<?php
// EJEMPLO DE ENDPOINT. Requiere PHP, MySQL y PHPMailer configurados en el servidor.
// No se envían correos hasta que el correo institucional autorizado sea agregado.
// Nunca publiques credenciales de correo o base de datos en archivos del frontend.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['message' => 'Método no permitido.']);
  exit;
}
$input = json_decode(file_get_contents('php://input'), true);
$required = ['location', 'bathroom', 'category', 'description'];
foreach ($required as $field) {
  if (empty($input[$field]) || !is_string($input[$field])) {
    http_response_code(422);
    echo json_encode(['message' => 'Completa todos los campos obligatorios.']);
    exit;
  }
}
$allowedLocations = ['A lado de papelería', 'Los baños nuevos', 'Los de los salones que se van a derrumbar'];
$allowedBathrooms = ['Damas', 'Caballeros'];
if (!in_array($input['location'], $allowedLocations, true) ||
    !in_array($input['bathroom'], $allowedBathrooms, true) ||
    mb_strlen($input['description']) > 1000) {
  http_response_code(422);
  echo json_encode(['message' => 'Los datos del reporte no son válidos.']);
  exit;
}
// Pendiente de implementación: insertar en MySQL y notificar por correo.
// Configurar el destinatario institucional autorizado en el servidor, nunca en JavaScript.
http_response_code(503);
echo json_encode(['message' => 'El sistema de recepción todavía no está habilitado.']);
?>