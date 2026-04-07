<?php
// =============================================
// contact.php — VIM MARKETING
// Procesa formulario, guarda en MySQL, envía emails
// =============================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// Solo POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// Leer JSON del body
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
    exit;
}

// Sanitizar datos
$name    = htmlspecialchars(strip_tags(trim($input['name'] ?? '')));
$phone   = htmlspecialchars(strip_tags(trim($input['phone'] ?? '')));
$email   = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$service = htmlspecialchars(strip_tags(trim($input['service'] ?? '')));
$message = htmlspecialchars(strip_tags(trim($input['message'] ?? '')));
$lang    = ($input['lang'] ?? 'es') === 'en' ? 'en' : 'es';

// Validar requeridos
if (empty($name) || empty($email) || empty($message)) {
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'error' => 'Invalid email']);
    exit;
}

// ---- GUARDAR EN BASE DE DATOS ----
try {
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    // Crear tabla si no existe
    $pdo->exec("CREATE TABLE IF NOT EXISTS contactos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        telefono VARCHAR(30),
        servicio VARCHAR(80),
        mensaje TEXT NOT NULL,
        idioma VARCHAR(5) DEFAULT 'es',
        fecha DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    $stmt = $pdo->prepare("INSERT INTO contactos (nombre, email, telefono, servicio, mensaje, idioma) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $email, $phone, $service, $message, $lang]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'DB error: ' . $e->getMessage()]);
    exit;
}

// ---- ENVIAR CORREOS CON PHPMailer ----
// Asegúrate de subir PHPMailer a tu hosting en la carpeta phpmailer/
require_once 'phpmailer/Exception.php';
require_once 'phpmailer/PHPMailer.php';
require_once 'phpmailer/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

function createMailer(): PHPMailer {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = MAIL_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = MAIL_USER;
    $mail->Password   = MAIL_PASS;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = MAIL_PORT;
    $mail->CharSet    = 'UTF-8';
    $mail->setFrom(MAIL_FROM, MAIL_FROM_NAME);
    return $mail;
}

$serviceLabels = [
    'redes'  => 'Redes Sociales / Social Media',
    'google' => 'Google Ads',
    'meta'   => 'Meta Ads',
    'tiktok' => 'TikTok Ads',
    'web'    => 'Desarrollo Web / Web Development',
    'otro'   => 'Otro / Other',
    ''       => '—'
];
$serviceLabel = $serviceLabels[$service] ?? $service;
$dateFormatted = date('d/m/Y H:i');

// -- EMAIL ADMIN --
$adminSubject = "🔔 Nuevo contacto VIM Marketing — $name";
$adminBody = '
<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"/>
<style>
  body{margin:0;padding:0;background:#080c10;font-family:\'Helvetica Neue\',sans-serif;}
  .wrap{max-width:600px;margin:0 auto;background:#0d1117;border:1px solid rgba(0,120,201,0.2);}
  .header{background:#0078C9;padding:32px 40px;text-align:center;}
  .header img{height:46px;}
  .badge{display:inline-block;background:rgba(255,255,255,0.15);color:white;font-size:11px;letter-spacing:2px;text-transform:uppercase;padding:6px 16px;margin-top:12px;border-radius:2px;}
  .body{padding:40px;}
  .title{color:#f0f4f8;font-size:22px;font-weight:700;margin-bottom:8px;}
  .subtitle{color:#8a9bb0;font-size:13px;margin-bottom:32px;}
  .field{margin-bottom:20px;border-bottom:1px solid rgba(0,120,201,0.12);padding-bottom:20px;}
  .field:last-child{border-bottom:none;}
  .label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#0078C9;margin-bottom:6px;font-family:monospace;}
  .value{font-size:15px;color:#f0f4f8;line-height:1.6;}
  .btn{display:inline-block;background:#0078C9;color:white;text-decoration:none;padding:14px 32px;font-size:14px;font-weight:600;letter-spacing:1px;margin-top:28px;}
  .footer{padding:24px 40px;border-top:1px solid rgba(0,120,201,0.12);text-align:center;}
  .footer p{color:#8a9bb0;font-size:11px;margin:0;letter-spacing:0.5px;}
</style></head>
<body>
<div class="wrap">
  <div class="header">
    <div style="color:white;font-size:32px;font-weight:900;letter-spacing:2px;">VIM</div>
    <div style="color:rgba(255,255,255,0.7);font-size:11px;letter-spacing:4px;margin-top:2px;">MARKETING</div>
    <div class="badge">Nuevo lead recibido</div>
  </div>
  <div class="body">
    <div class="title">¡Tienes un nuevo contacto!</div>
    <div class="subtitle">Recibido el ' . $dateFormatted . '</div>
    <div class="field"><div class="label">Nombre</div><div class="value">' . $name . '</div></div>
    <div class="field"><div class="label">Email</div><div class="value"><a href="mailto:' . $email . '" style="color:#1a9aff;text-decoration:none;">' . $email . '</a></div></div>
    <div class="field"><div class="label">Teléfono</div><div class="value">' . ($phone ?: '—') . '</div></div>
    <div class="field"><div class="label">Servicio de interés</div><div class="value">' . $serviceLabel . '</div></div>
    <div class="field"><div class="label">Mensaje</div><div class="value">' . nl2br($message) . '</div></div>
    <a href="mailto:' . $email . '?subject=Re: Contacto VIM Marketing" class="btn">Responder ahora →</a>
  </div>
  <div class="footer"><p>VIM Marketing · contacto@vimmarketing.com.mx · vimmarketing.com.mx</p></div>
</div>
</body></html>';

// -- EMAIL CLIENTE --
$clientSubjectEs = "¡Tu mensaje llegó! — VIM Marketing";
$clientSubjectEn = "Your message arrived! — VIM Marketing";
$clientSubject   = $lang === 'en' ? $clientSubjectEn : $clientSubjectEs;

$clientBody = '
<!DOCTYPE html><html lang="' . $lang . '"><head><meta charset="UTF-8"/>
<style>
  body{margin:0;padding:0;background:#f4f7fb;font-family:\'Helvetica Neue\',sans-serif;}
  .wrap{max-width:600px;margin:0 auto;background:#ffffff;}
  .header{background:#0078C9;padding:40px;text-align:center;}
  .header-title{color:white;font-size:36px;font-weight:900;letter-spacing:3px;}
  .header-sub{color:rgba(255,255,255,0.75);font-size:11px;letter-spacing:4px;margin-top:4px;}
  .body{padding:48px 40px;}
  .greeting{font-size:24px;font-weight:700;color:#080c10;margin-bottom:12px;}
  .text{font-size:15px;color:#444;line-height:1.7;margin-bottom:24px;}
  .summary{background:#f4f7fb;border-left:3px solid #0078C9;padding:24px 28px;margin:28px 0;}
  .sum-label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#0078C9;margin-bottom:4px;font-family:monospace;}
  .sum-value{font-size:14px;color:#222;margin-bottom:16px;}
  .sum-value:last-child{margin-bottom:0;}
  .divider{height:1px;background:#e8edf2;margin:28px 0;}
  .contact-box{background:#0078C9;padding:28px;text-align:center;margin:28px 0;}
  .contact-box p{color:rgba(255,255,255,0.85);font-size:13px;margin:0 0 16px;}
  .contact-box a{color:white;font-size:15px;font-weight:700;text-decoration:none;}
  .footer{background:#080c10;padding:28px 40px;text-align:center;}
  .footer p{color:#8a9bb0;font-size:11px;margin:4px 0;letter-spacing:0.5px;}
  .socials{margin:16px 0;}
  .socials a{display:inline-block;background:rgba(255,255,255,0.08);color:#8a9bb0;padding:8px 16px;font-size:12px;text-decoration:none;margin:0 4px;}
  .socials a:hover{color:white;}
</style></head>
<body>
<div class="wrap">
  <div class="header">
    <div class="header-title">VIM</div>
    <div class="header-sub">MARKETING</div>
  </div>
  <div class="body">
    <div class="greeting">' . ($lang === 'en' ? "Hi, $name! 👋" : "¡Hola, $name! 👋") . '</div>
    <p class="text">' . ($lang === 'en'
      ? "Thank you for contacting <strong>VIM Marketing</strong>. We have received your message and our team will get back to you within the next <strong>24 business hours</strong>."
      : "Gracias por contactar a <strong>VIM Marketing</strong>. Hemos recibido tu mensaje y nuestro equipo se comunicará contigo en las próximas <strong>24 horas hábiles</strong>.") . '</p>

    <div class="summary">
      <div class="sum-label">' . ($lang === 'en' ? 'Service' : 'Servicio') . '</div>
      <div class="sum-value">' . $serviceLabel . '</div>
      <div class="sum-label">' . ($lang === 'en' ? 'Your message' : 'Tu mensaje') . '</div>
      <div class="sum-value">' . nl2br($message) . '</div>
      <div class="sum-label">' . ($lang === 'en' ? 'Received' : 'Recibido') . '</div>
      <div class="sum-value">' . $dateFormatted . '</div>
    </div>

    <p class="text">' . ($lang === 'en'
      ? "If you need to reach us sooner, don't hesitate to write to us via WhatsApp or email."
      : "Si necesitas comunicarte antes, no dudes en escribirnos por WhatsApp o al correo.") . '</p>

    <div class="contact-box">
      <p>' . ($lang === 'en' ? 'Contact us directly:' : 'Contáctanos directamente:') . '</p>
      <a href="https://wa.me/524761273020">WhatsApp: +52 476 127 3020</a>
    </div>
  </div>

  <div class="footer">
    <div class="socials">
      <a href="https://facebook.com/vimmarketing">Facebook</a>
      <a href="https://instagram.com/vim.marketing">Instagram</a>
    </div>
    <p>VIM Marketing · contacto@vimmarketing.com.mx</p>
    <p>vimmarketing.com.mx · León, Guanajuato, México</p>
  </div>
</div>
</body></html>';

// Enviar ambos correos
try {
    // Correo al admin
    $mailAdmin = createMailer();
    $mailAdmin->addAddress(MAIL_ADMIN, 'VIM Marketing');
    $mailAdmin->addReplyTo($email, $name);
    $mailAdmin->isHTML(true);
    $mailAdmin->Subject = $adminSubject;
    $mailAdmin->Body    = $adminBody;
    $mailAdmin->send();

    // Correo al cliente
    $mailClient = createMailer();
    $mailClient->addAddress($email, $name);
    $mailClient->isHTML(true);
    $mailClient->Subject = $clientSubject;
    $mailClient->Body    = $clientBody;
    $mailClient->send();

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    // El registro en DB fue exitoso pero falló el correo
    echo json_encode(['success' => true, 'warning' => 'Mail error: ' . $e->getMessage()]);
}