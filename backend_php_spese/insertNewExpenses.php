<?php
// Importa file con connessione al DB
include 'clientSQL.php';

// Imposta gli header per CORS e tipo di risposta JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

// Gestione chiamata preflight (richiesta OPTIONS usata da browser)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0); // termina subito senza errori
}

// Forza UTF-8 nel DB
$connection->set_charset("utf8");

// Legge il body della richiesta (JSON inviato dal frontend)
$data = json_decode(file_get_contents('php://input'), true);

// Controllo se esiste il token
if (!isset($data['token'])) {
    echo json_encode(["success" => false, "message" => "Token is required"]);
    exit;
}

$token = $data['token'];

// Recupero l'utente a partire dal token
$sqlUser = "SELECT u.id 
            FROM utente u 
            INNER JOIN token t ON u.id = t.utente_id 
            WHERE t.token = ?";

$stmtUser = $connection->prepare($sqlUser);
$stmtUser->bind_param("s", $token); // "s" → stringa
$stmtUser->execute();
$result = $stmtUser->get_result();

// Se non trovo nessun utente con quel token → token non valido
if ($result->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "Invalid token"]);
    exit;
}

// Recupero l'id dell'utente
$row = $result->fetch_assoc();
$utente_id = $row['id'];
$stmtUser->close();

// Inserisco la nuova spesa per l'utente
$sql = "INSERT INTO spese (utente_id, data_scadenza, importo, categoria) 
        VALUES (?, ?, ?, ?)";

$stmt = $connection->prepare($sql);

$dataScadenza = date('Y-m-d', strtotime($data['data_scadenza']));

// bind_param:
// - i = integer
// - s = string
// - d = double
$stmt->bind_param(
    "isds",
    $utente_id,                  // i → ID utente
    $dataScadenza,               // s → data scadenza
    $data['importo'],            // d → importo numerico
    $data['categoria']          // s → categoria
);

// Eseguo l'inserimento e verifico se è andato a buon fine
if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "New record created successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Error creating new record"]);
}

// Chiudo statement e connessione
$stmt->close();
$connection->close();
