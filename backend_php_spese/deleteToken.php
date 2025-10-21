<?php
include 'clientSQL.php';

// Headers per CORS e JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Gestione richiesta preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Disabilita errori in produzione
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Forza UTF-8 per la connessione
$connection->set_charset("utf8");

// Legge il body JSON
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "Invalid JSON body"]);
    exit;
}

// Controllo presenza token
if (empty($data['token'])) {
    echo json_encode(["success" => false, "message" => "Token is required"]);
    exit;
}

$token = $data['token'];

// Recupera utente tramite token
$sqlUser = "SELECT u.id 
             FROM utente u 
             INNER JOIN token t ON u.id = t.utente_id 
             WHERE t.token = ?";

$stmtUser = $connection->prepare($sqlUser);
if (!$stmtUser) {
    echo json_encode(["success" => false, "message" => "SQL error preparing token check"]);
    exit;
}

$stmtUser->bind_param("s", $token);
$stmtUser->execute();
$result = $stmtUser->get_result();

if ($result->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "Invalid token"]);
    $stmtUser->close();
    $connection->close();
    exit;
}

$row = $result->fetch_assoc();
$utente_id = $row['id'];
$stmtUser->close();

// Elimina il token associato all'utente
$sqlDelete = "DELETE FROM token WHERE utente_id = ?";
$stmt = $connection->prepare($sqlDelete);

if (!$stmt) {
    echo json_encode(["success" => false, "message" => "SQL error preparing delete"]);
    $connection->close();
    exit;
}

$stmt->bind_param("i", $utente_id);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(["success" => true, "message" => "Logout successful, token deleted"]);
    } else {
        echo json_encode(["success" => false, "message" => "No token found for this user"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Error executing delete"]);
}

$stmt->close();
$connection->close();
?>