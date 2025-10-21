<?php
include 'clientSQL.php';

// Imposta gli header
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Gestione richiesta preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Mostra errori solo in sviluppo
ini_set('display_errors', 0);
error_reporting(E_ALL);

// Forza UTF-8
$connection->set_charset("utf8");

// Legge il body JSON
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "Invalid JSON body"]);
    exit;
}

// Controllo token
if (!isset($data['token'])) {
    echo json_encode(["success" => false, "message" => "Token is required"]);
    exit;
}

$token = $data['token'];

// Recupero utente da token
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
    exit;
}

$row = $result->fetch_assoc();
$utente_id = $row['id'];
$stmtUser->close();

// DELETE — molto meglio usare l’id univoco se esiste
$sql = "DELETE FROM spese 
        WHERE importo = ? 
        AND utente_id = ?
        AND categoria = ?
        ";

$stmt = $connection->prepare($sql);
if (!$stmt) {
    echo json_encode(["success" => false, "message" => "SQL error preparing delete"]);
    exit;
}


$stmt->bind_param(
    "sis",
    $data['importo'],
    $utente_id,
    $data['categoria']
);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(["success" => true, "message" => "Record deleted successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "No matching record found"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Error executing delete"]);
}

$stmt->close();
$connection->close();
