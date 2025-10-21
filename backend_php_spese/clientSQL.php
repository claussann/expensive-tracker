<?php 
$connection = new mysqli(
    'localhost', 
    'root', 
    '', 
    'spese');

if ($connection->connect_error) {
    die("Connection failed: " . $connection->connect_error);
}
?>