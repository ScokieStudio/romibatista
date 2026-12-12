<?php
/* API pública: devuelve los precios vigentes para la sección Servicios. */
declare(strict_types=1);

require __DIR__ . '/_comun.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

try {
    echo json_encode(['precios' => sb_precios()], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudieron leer los precios.']);
}
