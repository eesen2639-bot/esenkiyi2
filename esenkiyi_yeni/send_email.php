<?php
// ===============================================
// send_email.php - PHPMailer ile Güvenli Gönderim
// ===============================================

// 1. GEREKLİ KÜTÜPHANELERİ YÜKLEME (Dosya yolunu kontrol edin!)
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Projenizdeki PHPMailer dosyalarının yolunu kontrol edin.
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

// Hata gösterimini sadece AJAX'a JSON yanıtı verebilmek için gizle
error_reporting(0);
ini_set('display_errors', 0);
header('Content-Type: application/json');

// ----------------------------------------------------
// 2. YAPILANDIRMA (CRITICAL: Kendi Gmail Bilgilerinizle Doldurun)
// ----------------------------------------------------

// Form verilerinin gideceği e-posta adresi (ALICI)
$toEmail   = "cemdogabedir@gmail.com"; 
$siteName  = "ESENKIYI Denizcilik";

// SMTP Kimliği (GÖNDERİCİ - XAMPP'tan gönderimi sağlayacak kimlik)
$smtpUser  = "belizbasr429@gmail.com"; // Uygulama şifresinin ait olduğu hesap
$smtpPass  = "xpgymkqwdewhbnii";    // Uygulama Şifreniz (Boşlukları silin!)

// Güvenli veri alımı
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    echo json_encode(['success' => false, 'message' => 'Geçersiz istek.']);
    exit;
}

$name    = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_STRING);
$email   = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$subject = filter_input(INPUT_POST, 'subject', FILTER_SANITIZE_STRING);
$message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_STRING);

// Temel doğrulama
if (empty($name) || empty($email) || empty($subject) || empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Lütfen tüm alanları doldurun.']);
    exit;
}

// ----------------------------------------------------
// 3. E-POSTA GÖNDERME İŞLEMİ
// ----------------------------------------------------

$mail = new PHPMailer(true);

try {
    // Sunucu Ayarları
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com'; 
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtpUser;      // Uygulama Şifresi Kimliği
    $mail->Password   = str_replace(' ', '', $smtpPass); // Şifredeki boşlukları temizler
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; // TLS şifrelemesi
    $mail->Port       = 587;

    // Alıcı ve Gönderici Ayarları
    $mail->setFrom($smtpUser, $siteName); // Gerçek gönderen: Sizin Gmail hesabınız
    $mail->addAddress($toEmail);          // Mesajın gideceği adres (ALICI)
    $mail->addReplyTo($email, $name);     // Kullanıcının adresine yanıt verebilme

    // İçerik
    $mail->isHTML(false); // Plain text (Düz metin) formatında gönder
    $mail->Subject = "{$siteName} | Yeni Form: {$subject}";
    
    $mailBody = "Adı Soyadı: {$name}\n";
    $mailBody .= "E-posta: {$email}\n";
    $mailBody .= "Konu: {$subject}\n";
    $mailBody .= "Mesaj:\n{$message}\n";
    
    $mail->Body = $mailBody;

    $mail->send();
    echo json_encode(['success' => true, 'message' => 'Mesajınız başarıyla gönderildi.']);

} catch (Exception $e) {
    // Hata durumunda PHP'nin kendi hata mesajını göster (Debug için faydalı)
    // $e->getMessage() ile gerçek SMTP hatasını alırız.
    echo json_encode(['success' => false, 'message' => 'Sunucu hatası: E-posta gönderilemedi. Mailer Hatası: ' . $mail->ErrorInfo]);
}
?>