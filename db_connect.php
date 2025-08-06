<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Database connection details
$servername = "localhost"; // Host (usually localhost)
$username = "root";        // MySQL username
$password = "NoKa4002";            // MySQL password (set it if you have one)
$database = "store";       // Name of your database

// Create a connection
$conn = new mysqli($servername, $username, $password, $database);

// Check the connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
else {
    echo "Connected successfully";
}

?>
