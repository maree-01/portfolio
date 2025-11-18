<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $input = json_decode(file_get_contents('php://input'), true);
    
    $name = isset($input['name']) ? trim($input['name']) : '';
    $email = isset($input['email']) ? trim($input['email']) : '';
    $message = isset($input['message']) ? trim($input['message']) : '';
    
    // Validation
    if (empty($name) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(['error' => 'All fields are required']);
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid email address']);
        exit;
    }
    
    // Email configuration
    $to = 'mareeswariap@gmail.com'; // Your email
    $subject = 'Portfolio Contact: ' . $name;
    $email_content = "Name: $name\nEmail: $email\nMessage:\n$message";
    $headers = "From: $email\r\nReply-To: $email\r\n";
    
    // Send email
    if (mail($to, $subject, $email_content, $headers)) {
        // Save to file as backup
        $log_entry = date('Y-m-d H:i:s') . " - $name ($email): $message\n";
        file_put_contents('contact_messages.txt', $log_entry, FILE_APPEND | LOCK_EX);
        
        echo json_encode(['success' => 'Message sent successfully']);
    } else {
        // Fallback: Save to file only
        $log_entry = date('Y-m-d H:i:s') . " - $name ($email): $message\n";
        file_put_contents('contact_messages.txt', $log_entry, FILE_APPEND | LOCK_EX);
        
        echo json_encode(['success' => 'Message received and saved']);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>