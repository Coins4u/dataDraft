<?php
/**
 * Optional PHP endpoint (use on hosting that runs PHP, e.g. Apache).
 * Next.js on Vercel does not execute PHP — the live app uses /api/send-invoice instead.
 *
 * Customer email subject must include tier name + full product description.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$productName = trim((string)($data['productName'] ?? ''));
$productDescription = trim((string)($data['productDescription'] ?? ''));
$emailRaw = trim((string)($data['email'] ?? ''));
$customerEmail = filter_var($emailRaw, FILTER_VALIDATE_EMAIL);

if ($productName === '' || $productDescription === '' || $customerEmail === false) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing or invalid productName, productDescription, or email']);
    exit;
}

// Explicit subject: Tier name + new description (full text)
$customerSubject = $productName . ': ' . $productDescription;

// UTF-8 safe Subject header for mail()
$encodedSubject = function_exists('mb_encode_mimeheader')
    ? mb_encode_mimeheader($customerSubject, 'UTF-8', 'B', "\r\n")
    : $customerSubject;

// Wire your SMTP/mail transport here, e.g.:
// $body = (string)($data['htmlBody'] ?? '');
// $headers = "MIME-Version: 1.0\r\nContent-type: text/html; charset=UTF-8\r\nFrom: ...\r\n";
// mail($customerEmail, $encodedSubject, $body, $headers);

echo json_encode([
    'ok' => true,
    'customerSubject' => $customerSubject,
    'customerSubjectEncoded' => $encodedSubject,
]);
