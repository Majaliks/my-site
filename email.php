<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name    = htmlspecialchars($_POST["name"]);
    $phone   = htmlspecialchars($_POST["phone"]);
    $message = htmlspecialchars($_POST["message"]);

    // Адрес, на который нужно отправить письмо
    $to = "gojdovv@gmail.com";

    // Тема письма
    $subject = "Заявка на фотосессию от $name";

    // Сообщение
    $email_message  = "Имя: $name\n";
    $email_message .= "Телефон: $phone\n";
    $email_message .= "Сообщение:\n$message";

    // Отправка письма
    mail($to, $subject, $email_message);

    // Перенаправление обратно на сайт
    header("Location: index.html");
}
?>
