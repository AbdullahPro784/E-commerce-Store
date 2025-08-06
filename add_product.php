<?php
include 'C:\Users\Abdullah Pro\Desktop\Database Lab\Final Project\Front end\db_connect.php';

// Check if form data is sent via POST
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $productID = $_POST['productID'];
    $productName = $_POST['productName'];
    $price = $_POST['price'];
    $stockLevel = $_POST['stockLevel'];
    $supplierID = $_POST['supplierID'];
    $departmentID = $_POST['departmentID'];
    $reOrderLevel = $_POST['reOrderLevel'];

    $sql = "INSERT INTO Product (ProductID, ProductName, Price, StockLevel, SupplierID, DepartmentID, ReOrderLevel)
            VALUES ('$productID', '$productName', '$price', '$stockLevel', '$supplierID', '$departmentID', '$reOrderLevel')";

    if ($conn->query($sql) === TRUE) {
        echo "Product added successfully.";
    } else {
        echo "Error: " . $sql . "<br>" . $conn->error;
    }
}
?>
