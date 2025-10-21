<?php
// importa il file con la conessione al db
include 'clientSQL.php';

//imposta gli header per permettere richieste da altri domini (CORS) e specifica che la risposta è in JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");

//forza l'uso del CHARACTER SET UTF-8 nel db
$connection->set_charset("utf8");

//prende il body della richiesta

$data = json_decode(file_get_contents('php://input'), true);

// controlla che sia stato passato il token altrimenti da errore 

if(!isset($data['token'])){
    echo json_encode(["success" => false, "message" => "Token is required"]);
    exit;
}

$token = $data['token'];

//SELECT dei dati dell'utente a partire dal token

$sql = "
SELECT 
    u.id, 
    u.nome, 
    u.cognome, 
    u.email, 
    u.data_nascita, 
    s.data_scadenza, 
    s.importo, 
    s.categoria
FROM utente u
    JOIN token t ON u.id = t.utente_id
    LEFT JOIN spese s ON u.id = s.utente_id
WHERE t.token = ?
";

// esecuzione query per ottenere i dati dell'utente
$stmt = $connection->prepare($sql);
$stmt->bind_param("s", $token);
$stmt->execute();
$result = $stmt->get_result();

// Se troviamo dati, costruiamo la risposta
if ($result->num_rows > 0) {
    $user = null;
    $spese = [];

    while ($row = $result->fetch_assoc()) {
        // Alla prima riga, salviamo i dati utente
        if ($user === null) {
            $user = [
                "id" => $row["id"],
                "nome" => $row["nome"],
                "cognome" => $row["cognome"],
                "email" => $row["email"],
                "data_nascita" => $row["data_nascita"],
                "categoria" => $row["categoria"]
            ];
        }

        // Se c'è una spesa (importo non nullo), la aggiungiamo
        if (!empty($row["importo"])) {
            $spese[] = [
                "data_scadenza" => $row["data_scadenza"],
                "importo" => $row["importo"],
                "categoria" => $row["categoria"]
            ];
        }
    }

    // Aggiungiamo le spese all'utente
    $user["spese"] = $spese;

    echo json_encode(["success" => true, "user" => $user], JSON_UNESCAPED_UNICODE);

} else {
    echo json_encode(["success" => false, "message" => "Invalid token"]);
}

$stmt->close();
$connection->close();
?>