<?php
include 'clientSQL.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$connection->set_charset("utf8");

$data = json_decode(file_get_contents('php://input'), true);

//Verifica che la password sia presente
if (!isset($data['password'])) {
    echo json_encode(["success" => false, "message" => "Password is required"]);
    exit;
}

//hash della password con algoritmo sicuro (bycrypt/aragon2 se disponibile)
$hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);

$stmt = $connection->prepare("INSERT INTO utente (username, password, nome, cognome, data_nascita, email) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param(
    "ssssss",
    $data['userName'],
    $hashedPassword, // password hashata
    $data['firstName'],
    $data['lastName'],
    $data['dateOfBirth'],
    $data['email']
);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "New user created successfully"]);
} else {
    echo json_encode(["success" => false, "message" => $stmt->error]);
}

$stmt->close();
$connection->close();
?>