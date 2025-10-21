<?php
include 'clientSQL.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

$connection->set_charset("utf8");

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['token'])) {
    echo json_encode(["success" => false, "message" => "Token is required"]);
    exit;
}

$token = $data['token'];

// PRIMO: prendo l'ID utente dal token
$sqlUser = "SELECT u.id FROM utente u INNER JOIN token t ON u.id = t.utente_id WHERE t.token = ?";
$stmtUser = $connection->prepare($sqlUser);
$stmtUser->bind_param("s", $token);
$stmtUser->execute();
$resultUser = $stmtUser->get_result();

if ($resultUser->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "Invalid token"]);
    exit;
}

$rowUser = $resultUser->fetch_assoc();
$utente_id = $rowUser['id'];
$stmtUser->close();

// SECONDO: prendo le spese dell’utente
$sqlSpese = "SELECT id, importo, categoria, data_scadenza
             FROM spese
             WHERE utente_id = ?";


$stmtSpese = $connection->prepare($sqlSpese);
$stmtSpese->bind_param("i", $utente_id);
$stmtSpese->execute();
$resultSpese = $stmtSpese->get_result();

$spese = [];
while ($row = $resultSpese->fetch_assoc()) {
    $spese[] = $row;
}

echo json_encode([
    "success" => true,
    "spese" => $spese
]);

$stmtSpese->close();
$connection->close();
?>
