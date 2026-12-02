<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

// Данные из формы
$name    = trim(htmlspecialchars($_POST["name"] ?? ""));
$phone   = trim(htmlspecialchars($_POST["phone"] ?? ""));
$message = trim(htmlspecialchars($_POST["message"] ?? ""));

if (!empty($_POST["_honey"])) { exit; }   // ловушка для ботов

if ($name === "" || $phone === "") {
    exit("Заполните обязательные поля.");
}

// 1. Ваша почта
$to = "gojdovv@gmail.com";

// 2. Адрес отправителя берётся из домена сайта автоматически
$host = preg_replace('/^www\./', '', $_SERVER['SERVER_NAME'] ?? 'localhost');
$from = "noreply@" . $host;

$subject = "=?UTF-8?B?" . base64_encode("Заявка на фотосессию от $name") . "?=";

$body  = "Имя: $name\n";
$body .= "Телефон: $phone\n";
$body .= "Пожелания: " . ($message ?: "не указаны") . "\n";

$headers  = "From: TeliphonPhoto <$from>\r\n";
$headers .= "Reply-To: $from\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    echo "<script>alert('Спасибо! Заявка отправлена.'); location.href='index.html';</script>";
} else {
    echo "<script>alert('Не удалось отправить заявку. Попробуйте позже.'); history.back();</script>";
}
?>
