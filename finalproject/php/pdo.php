<?php
// connect_pdo.php
// Nancy Thummar - Adriana Cruz - Paola Assis

$host = "localhost";
$dbname = "brewandbloom";
$username = "root";
$password = "";

try {
    $dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";
    $pdo = new PDO($dsn, $username, $password);

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    // in case database fails
    die("Database connection failed: " . $e->getMessage());
}
?>