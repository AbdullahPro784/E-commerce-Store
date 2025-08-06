<?php
include 'db_connect.php';

$action = $_GET['action'] ?? '';

if ($action === 'view') {
    $result = $conn->query("SELECT * FROM Product");
    echo json_encode($result->fetch_all(MYSQLI_ASSOC));
} elseif ($action === 'add') {
    $name = $_POST['productName'];
    $price = $_POST['price'];
    $stock = $_POST['stockLevel'];
    $conn->query("INSERT INTO Product (ProductName, Price, StockLevel) VALUES ('$name', $price, $stock)");
    echo "Product added successfully!";
} elseif ($action === 'delete') {
    $id = $_GET['id'];
    $conn->query("DELETE FROM Product WHERE ProductID = $id");
    echo "Product deleted successfully!";
}
?>
