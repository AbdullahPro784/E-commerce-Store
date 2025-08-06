document.addEventListener("DOMContentLoaded", function () {
    loadProducts();

    const form = document.getElementById("addProductForm");
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        fetch("php/products.php?action=add", {
            method: "POST",
            body: formData
        })
        .then(response => response.text())
        .then(data => {
            alert(data);
            form.reset();
            loadProducts();
        })
        .catch(error => console.error("Error:", error));
    });
});

function loadProducts() {
    fetch("php/products.php?action=view")
        .then(response => response.json())
        .then(data => {
            const tableBody = document.querySelector("#productTable tbody");
            tableBody.innerHTML = "";

            data.forEach(product => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${product.ProductID}</td>
                    <td>${product.ProductName}</td>
                    <td>${product.Price}</td>
                    <td>${product.StockLevel}</td>
                    <td><button onclick="deleteProduct(${product.ProductID})">Delete</button></td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error:", error));
}

function deleteProduct(productId) {
    fetch(`php/products.php?action=delete&id=${productId}`)
        .then(response => response.text())
        .then(data => {
            alert(data);
            loadProducts();
        })
        .catch(error => console.error("Error:", error));
}
