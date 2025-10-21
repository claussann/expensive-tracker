<?php
include 'clientSQL.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$connection->set_charset("utf8");

$data = json_decode(file_get_contents('php://input'), true);

//Verifica che la password sia presente
if (!isset($data['password']) || !isset($data['userName'])) {
    echo json_encode(["success" => false, "message" => "Password is required"]);
    exit;
}

// prepara la query per cercare l'utente
$stmt = $connection->prepare("SELECT * FROM utente WHERE username = ?");
$stmt->bind_param("s", $data['userName']);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    if (password_verify($data['password'], $user['password'])) {

        //genera il token
        $token = bin2hex(random_bytes(32));

        //salva il token nel database
        $stmtToken = $connection->prepare("REPLACE INTO token (utente_id, token) VALUES (?, ?)");
        $stmtToken->bind_param("is", $user['id'], $token);
        $stmtToken->execute();
        $stmtToken->close();

        //restituisci il token al frontend
        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "token" => $token,
            "userId" => $user['id']
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Invalid username or password"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Invalid username or password"]);
}

$stmt->close();
$connection->close();
