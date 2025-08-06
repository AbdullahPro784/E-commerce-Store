<?php
header("Content-Type: application/json");

$servername = "localhost";
$username = "root";
$password = ""; // Replace with your MySQL root password if applicable
$dbname = "store"; // Replace with your database name

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]));
}

// Get POST data
$transactionID = $_POST['transactionID'];
$customerID = $_POST['customerID'];
$employeeID = $_POST['employeeID'];
$transactionDate = $_POST['transactionDate'];
$totalAmount = $_POST['totalAmount'];

// Validate data
if (empty($transactionID) || empty($customerID) || empty($employeeID) || empty($transactionDate) || empty($totalAmount)) {
    echo json_encode(["success" => false, "message" => "All fields are required."]);
    exit;
}

// Insert into the database
$sql = "INSERT INTO Transactions (transactionID, customerID, employeeID, transactionDate, totalAmount) 
        VALUES ('$transactionID', '$customerID', '$employeeID', '$transactionDate', '$totalAmount')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["success" => true, "message" => "Transaction added successfully."]);
} else {
    echo json_encode(["success" => false, "message" => "Error: " . $conn->error]);
}

$conn->close();
?>
