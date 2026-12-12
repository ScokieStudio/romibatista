<?php
/* Panel para que la dueña cambie los precios de la sección Servicios. */
declare(strict_types=1);

require dirname(__DIR__) . '/api/_comun.php';

const SB_SESION_MAXIMA = 7200; // 2 horas sin actividad cierran la sesión

ini_set('session.use_strict_mode', '1');
session_name('sb_panel');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/admin/',
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Robots-Tag: noindex, nofollow');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

function e(string $texto): string
{
    return htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
}

function redirigir(string $aviso = ''): never
{
    if ($aviso !== '') {
        $_SESSION['aviso'] = $aviso;
    }
    header('Location: ./', true, 303);
    exit;
}

if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

$logueada = !empty($_SESSION['logueada']);
if ($logueada && time() - (int) ($_SESSION['ultimo'] ?? 0) > SB_SESION_MAXIMA) {
    $_SESSION = ['csrf' => $_SESSION['csrf']];
    session_regenerate_id(true);
    $logueada = false;
}
if ($logueada) {
    $_SESSION['ultimo'] = time();
}

$error = '';
$erroresPrecio = [];
$valoresEnviados = [];
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'desconocida');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['csrf'], (string) ($_POST['csrf'] ?? ''))) {
        $error = 'La página estaba abierta hace mucho. Volvé a intentarlo.';
    } else {
        $accion = (string) ($_POST['accion'] ?? '');
        try {
            if ($accion === 'entrar' && !$logueada) {
                if (sb_ip_bloqueada($ip)) {
                    $error = 'Demasiados intentos. Esperá 15 minutos y probá de nuevo.';
                } elseif (sb_verificar_clave((string) ($_POST['clave'] ?? ''))) {
                    sb_limpiar_fallos($ip);
                    session_regenerate_id(true);
                    $_SESSION['logueada'] = true;
                    $_SESSION['ultimo'] = time();
                    redirigir();
                } else {
                    sb_registrar_fallo($ip);
                    sleep(1);
                    $error = 'Contraseña incorrecta.';
                }
            } elseif ($accion === 'salir') {
                $_SESSION = [];
                session_regenerate_id(true);
                redirigir();
            } elseif ($accion === 'guardar' && $logueada) {
                $nuevos = [];
                foreach (SB_CATALOGO as $servicios) {
                    foreach ($servicios as $id => [$nombre]) {
                        $texto = (string) ($_POST['precio'][$id] ?? '');
                        $valoresEnviados[$id] = $texto;
                        $valor = sb_normalizar_precio($texto);
                        if ($valor === null) {
                            $erroresPrecio[$id] = 'Poné solo números, por ejemplo 20000.';
                        } else {
                            $nuevos[$id] = $valor;
                        }
                    }
                }
                if ($erroresPrecio === []) {
                    sb_guardar_precios($nuevos);
                    redirigir('Precios guardados. Ya se ven en la web.');
                }
                $error = 'Hay precios mal escritos. Revisá los marcados en rojo.';
            } elseif ($accion === 'clave' && $logueada) {
                $actual = (string) ($_POST['actual'] ?? '');
                $nueva = (string) ($_POST['nueva'] ?? '');
                $repetida = (string) ($_POST['repetida'] ?? '');
                if (!sb_verificar_clave($actual)) {
                    $error = 'La contraseña actual no es correcta.';
                } elseif (mb_strlen($nueva) < 8) {
                    $error = 'La contraseña nueva tiene que tener al menos 8 caracteres.';
                } elseif ($nueva !== $repetida) {
                    $error = 'Las dos contraseñas nuevas no coinciden.';
                } else {
                    sb_cambiar_clave($nueva);
                    redirigir('Contraseña cambiada.');
                }
            }
        } catch (Throwable $ex) {
            $error = 'No se pudo guardar. Probá de nuevo en un rato.';
        }
    }
}

$aviso = (string) ($_SESSION['aviso'] ?? '');
unset($_SESSION['aviso']);
$precios = $logueada ? sb_precios() : [];
$actualizado = $logueada ? (sb_leer_json('precios.json')['actualizado'] ?? null) : null;
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Precios · Somos Barber</title>
  <link rel="icon" href="/favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@500;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --fondo: #1f1f1f;
      --tarjeta: #2c2c2c;
      --borde: rgba(200, 155, 102, 0.3);
      --dorado: #c89b66;
      --texto: #f7f7f7;
      --suave: rgba(255, 255, 255, 0.6);
      --error: #ff8a7a;
      --ok: #9bd3a4;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background: var(--fondo);
      color: var(--texto);
      font: 16px/1.5 "Inter", system-ui, sans-serif;
    }
    main { max-width: 560px; margin: 0 auto; padding: 32px 16px 120px; }
    h1, h2 {
      font-family: "Oswald", sans-serif;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      margin: 0;
    }
    h1 { font-size: 26px; text-align: center; }
    h1 span { color: var(--dorado); }
    h2 { font-size: 15px; color: var(--dorado); margin-bottom: 16px; }
    .bajada { text-align: center; color: var(--suave); font-size: 14px; margin: 8px 0 28px; }
    .tarjeta {
      background: var(--tarjeta);
      border: 1px solid var(--borde);
      border-radius: 4px;
      padding: 20px;
      margin-bottom: 16px;
    }
    label { display: block; font-size: 14px; font-weight: 500; margin-bottom: 6px; }
    .fila { margin-bottom: 16px; }
    .fila:last-child { margin-bottom: 0; }
    .campo { position: relative; }
    .campo span {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--dorado);
      font-weight: 600;
      pointer-events: none;
    }
    input {
      width: 100%;
      font: inherit;
      font-size: 18px;
      color: var(--texto);
      background: #181818;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 4px;
      padding: 12px 14px;
    }
    .campo input { padding-left: 30px; font-variant-numeric: tabular-nums; }
    input:focus { outline: 2px solid var(--dorado); outline-offset: 1px; border-color: transparent; }
    .con-error input { border-color: var(--error); }
    .error-campo { color: var(--error); font-size: 13px; margin-top: 4px; }
    button {
      font: inherit;
      font-family: "Oswald", sans-serif;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border: 0;
      border-radius: 4px;
      padding: 14px 20px;
      cursor: pointer;
    }
    .principal { background: var(--dorado); color: #1f1f1f; width: 100%; }
    .principal:hover { filter: brightness(1.08); }
    .secundario { background: transparent; color: var(--suave); border: 1px solid rgba(255, 255, 255, 0.2); }
    .barra {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
      background: rgba(31, 31, 31, 0.95);
      border-top: 1px solid var(--borde);
    }
    .barra div { max-width: 560px; margin: 0 auto; }
    .mensaje { border-radius: 4px; padding: 12px 14px; margin-bottom: 16px; font-size: 15px; }
    .mensaje.ok { background: rgba(155, 211, 164, 0.12); color: var(--ok); border: 1px solid rgba(155, 211, 164, 0.4); }
    .mensaje.mal { background: rgba(255, 138, 122, 0.12); color: var(--error); border: 1px solid rgba(255, 138, 122, 0.4); }
    .pie { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 24px; font-size: 14px; }
    a { color: var(--dorado); }
    details summary { cursor: pointer; color: var(--suave); font-size: 14px; }
    details[open] summary { margin-bottom: 16px; }
    .nota { color: var(--suave); font-size: 13px; text-align: center; margin-top: 12px; }
  </style>
</head>
<body>
<main>
  <h1>Somos <span>Barber</span></h1>

<?php if (!sb_panel_configurado()): ?>
  <p class="bajada">Panel de precios</p>
  <div class="mensaje mal">El panel todavía no está configurado. Avisale a quien hizo la web.</div>

<?php elseif (!$logueada): ?>
  <p class="bajada">Panel de precios</p>
  <?php if ($error !== ''): ?><div class="mensaje mal" role="alert"><?= e($error) ?></div><?php endif; ?>
  <form method="post" class="tarjeta">
    <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
    <input type="hidden" name="accion" value="entrar">
    <div class="fila">
      <label for="clave">Contraseña</label>
      <input id="clave" name="clave" type="password" autocomplete="current-password" required autofocus>
    </div>
    <div class="fila">
      <button class="principal" type="submit">Entrar</button>
    </div>
  </form>

<?php else: ?>
  <p class="bajada">Cambiá los precios y tocá <strong>Guardar</strong>. Se actualizan en la web al instante.</p>
  <?php if ($aviso !== ''): ?><div class="mensaje ok" role="status"><?= e($aviso) ?></div><?php endif; ?>
  <?php if ($error !== ''): ?><div class="mensaje mal" role="alert"><?= e($error) ?></div><?php endif; ?>

  <form method="post" id="form-precios">
    <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
    <input type="hidden" name="accion" value="guardar">
    <?php foreach (SB_CATALOGO as $grupo => $servicios): ?>
      <section class="tarjeta">
        <h2><?= e($grupo) ?></h2>
        <?php foreach ($servicios as $id => [$nombre]):
            $valor = $valoresEnviados[$id] ?? number_format($precios[$id], 0, ',', '.');
            $tieneError = isset($erroresPrecio[$id]);
        ?>
          <div class="fila<?= $tieneError ? ' con-error' : '' ?>">
            <label for="p-<?= e($id) ?>"><?= e($nombre) ?></label>
            <div class="campo">
              <span aria-hidden="true">$</span>
              <input id="p-<?= e($id) ?>" name="precio[<?= e($id) ?>]" value="<?= e($valor) ?>"
                     inputmode="numeric" autocomplete="off" required
                     <?= $tieneError ? 'aria-invalid="true" aria-describedby="err-' . e($id) . '"' : '' ?>>
            </div>
            <?php if ($tieneError): ?>
              <div class="error-campo" id="err-<?= e($id) ?>"><?= e($erroresPrecio[$id]) ?></div>
            <?php endif; ?>
          </div>
        <?php endforeach; ?>
      </section>
    <?php endforeach; ?>
  </form>

  <?php if ($actualizado !== null): ?>
    <p class="nota">Última actualización: <?= e((new DateTime($actualizado))->setTimezone(new DateTimeZone('America/Argentina/Buenos_Aires'))->format('d/m/Y H:i')) ?></p>
  <?php endif; ?>

  <details class="tarjeta">
    <summary>Cambiar contraseña</summary>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
      <input type="hidden" name="accion" value="clave">
      <div class="fila">
        <label for="actual">Contraseña actual</label>
        <input id="actual" name="actual" type="password" autocomplete="current-password" required>
      </div>
      <div class="fila">
        <label for="nueva">Contraseña nueva (mínimo 8 caracteres)</label>
        <input id="nueva" name="nueva" type="password" autocomplete="new-password" minlength="8" required>
      </div>
      <div class="fila">
        <label for="repetida">Repetí la contraseña nueva</label>
        <input id="repetida" name="repetida" type="password" autocomplete="new-password" minlength="8" required>
      </div>
      <div class="fila">
        <button class="secundario" type="submit">Cambiar contraseña</button>
      </div>
    </form>
  </details>

  <div class="pie">
    <a href="/#servicios" target="_blank" rel="noopener">Ver la web</a>
    <form method="post">
      <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
      <input type="hidden" name="accion" value="salir">
      <button class="secundario" type="submit">Cerrar sesión</button>
    </form>
  </div>

  <div class="barra">
    <div><button class="principal" type="submit" form="form-precios">Guardar precios</button></div>
  </div>
<?php endif; ?>
</main>
</body>
</html>
