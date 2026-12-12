<?php
/*
 * Lógica compartida entre la API pública de precios (api/precios.php)
 * y el panel de la dueña (admin/index.php).
 *
 * Los datos se guardan FUERA de public_html (carpeta "datos-panel" al lado),
 * porque cada subida de `dist` a Hostinger reemplaza public_html entero.
 */
declare(strict_types=1);

/* ── Catálogo ─────────────────────────────────────────────────────────
 * Mantener ids, nombres y orden en sincronía con
 * src/components/site/Services.tsx. El precio es el valor por defecto
 * si todavía no se guardó nada desde el panel.
 */
const SB_CATALOGO = [
    'Cortes y color' => [
        'corte-clasico' => ['Corte clásico', 20000],
        'color'         => ['Color', 60000],
        'mechas'        => ['Mechas', 55000],
        'mechas-corte'  => ['Mechas/corte', 65000],
    ],
    'Barba y jubilados' => [
        'barba'                 => ['Barba', 13000],
        'corte-jubilado'        => ['Corte jubilado', 16000],
        'corte-barba-jubilado'  => ['Corte y Barba jubilado', 18000],
    ],
    'Combos y otros' => [
        'corte-barba'   => ['Corte y Barba', 22000],
        'global'        => ['Global', 65000],
        'global-corte'  => ['Global/corte', 75000],
        'lavado'        => ['Lavado', 5000],
    ],
];

const SB_PRECIO_MAXIMO = 9999999;

function sb_dir_datos(): string
{
    return dirname(__DIR__, 2) . '/datos-panel';
}

function sb_asegurar_dir_datos(): void
{
    $dir = sb_dir_datos();
    if (!is_dir($dir) && !mkdir($dir, 0700, true) && !is_dir($dir)) {
        throw new RuntimeException('No se pudo crear la carpeta de datos.');
    }
    // Por si alguna vez la carpeta queda dentro del sitio público.
    $htaccess = $dir . '/.htaccess';
    if (!is_file($htaccess)) {
        file_put_contents($htaccess, "Require all denied\n");
    }
}

function sb_leer_json(string $nombre): ?array
{
    $ruta = sb_dir_datos() . '/' . $nombre;
    if (!is_file($ruta)) {
        return null;
    }
    $datos = json_decode((string) file_get_contents($ruta), true);
    return is_array($datos) ? $datos : null;
}

/** Escribe primero a un temporal y lo renombra, así nunca queda un archivo a medias. */
function sb_escribir_json(string $nombre, array $datos): void
{
    sb_asegurar_dir_datos();
    $ruta = sb_dir_datos() . '/' . $nombre;
    $tmp = $ruta . '.' . bin2hex(random_bytes(4)) . '.tmp';
    $json = json_encode($datos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if (file_put_contents($tmp, $json, LOCK_EX) === false || !rename($tmp, $ruta)) {
        @unlink($tmp);
        throw new RuntimeException('No se pudo guardar ' . $nombre);
    }
}

/** Precios vigentes: lo guardado en el panel o, si falta, el valor por defecto. */
function sb_precios(): array
{
    $guardados = sb_leer_json('precios.json')['precios'] ?? [];
    $precios = [];
    foreach (SB_CATALOGO as $servicios) {
        foreach ($servicios as $id => [, $porDefecto]) {
            $valor = $guardados[$id] ?? null;
            $precios[$id] = is_int($valor) && $valor > 0 && $valor <= SB_PRECIO_MAXIMO ? $valor : $porDefecto;
        }
    }
    return $precios;
}

function sb_guardar_precios(array $precios): void
{
    sb_escribir_json('precios.json', [
        'precios' => $precios,
        'actualizado' => gmdate('c'),
    ]);
}

/** Acepta "20000", "20.000" o "$ 20.000". Devuelve null si no es un precio válido. */
function sb_normalizar_precio(string $texto): ?int
{
    $limpio = str_replace(['$', '.', ' '], '', trim($texto));
    if ($limpio === '' || !ctype_digit($limpio) || strlen($limpio) > 7) {
        return null;
    }
    $valor = (int) $limpio;
    return $valor > 0 && $valor <= SB_PRECIO_MAXIMO ? $valor : null;
}

function sb_formatear_precio(int $valor): string
{
    return '$' . number_format($valor, 0, ',', '.');
}

/* ── Contraseña ──────────────────────────────────────────────────────
 * Si la dueña ya la cambió desde el panel, vale la de datos-panel/acceso.json.
 * Si no, vale la inicial de admin/config.local.php (no está en git).
 */
function sb_panel_configurado(): bool
{
    return sb_leer_json('acceso.json') !== null || is_file(dirname(__DIR__) . '/admin/config.local.php');
}

function sb_verificar_clave(string $clave): bool
{
    $acceso = sb_leer_json('acceso.json');
    if ($acceso !== null && isset($acceso['hash'])) {
        return password_verify($clave, (string) $acceso['hash']);
    }
    $ruta = dirname(__DIR__) . '/admin/config.local.php';
    if (!is_file($ruta)) {
        return false;
    }
    $config = require $ruta;
    $calculado = hash_pbkdf2('sha256', $clave, (string) $config['sal'], (int) $config['iteraciones']);
    return hash_equals((string) $config['hash'], $calculado);
}

function sb_cambiar_clave(string $nueva): void
{
    sb_escribir_json('acceso.json', [
        'hash' => password_hash($nueva, PASSWORD_DEFAULT),
        'actualizado' => gmdate('c'),
    ]);
}

/* ── Límite de intentos ──────────────────────────────────────────────
 * 5 contraseñas mal en 15 minutos bloquean esa IP durante 15 minutos.
 */
const SB_MAX_INTENTOS = 5;
const SB_VENTANA_INTENTOS = 900;

function sb_con_intentos(callable $fn)
{
    sb_asegurar_dir_datos();
    $candado = fopen(sb_dir_datos() . '/intentos.lock', 'c');
    flock($candado, LOCK_EX);
    try {
        $intentos = sb_leer_json('intentos.json') ?? [];
        $ahora = time();
        foreach ($intentos as $ip => $registro) {
            if ($ahora - (int) $registro['desde'] > SB_VENTANA_INTENTOS) {
                unset($intentos[$ip]);
            }
        }
        [$resultado, $intentos] = $fn($intentos, $ahora);
        sb_escribir_json('intentos.json', $intentos);
        return $resultado;
    } finally {
        flock($candado, LOCK_UN);
        fclose($candado);
    }
}

function sb_ip_bloqueada(string $ip): bool
{
    return sb_con_intentos(fn(array $intentos) => [
        ($intentos[$ip]['n'] ?? 0) >= SB_MAX_INTENTOS,
        $intentos,
    ]);
}

function sb_registrar_fallo(string $ip): void
{
    sb_con_intentos(function (array $intentos, int $ahora) use ($ip) {
        $registro = $intentos[$ip] ?? ['n' => 0, 'desde' => $ahora];
        $registro['n']++;
        $intentos[$ip] = $registro;
        return [null, $intentos];
    });
}

function sb_limpiar_fallos(string $ip): void
{
    sb_con_intentos(function (array $intentos) use ($ip) {
        unset($intentos[$ip]);
        return [null, $intentos];
    });
}
