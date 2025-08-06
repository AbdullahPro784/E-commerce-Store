document.addEventListener("DOMContentLoaded", () => {
    // Load transactions when the page loads
    loadTransactions();

    // Handle form submission for adding transactions
    const transactionForm = document.querySelector("form");
    transactionForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(transactionForm);

        try {
            const response = await fetch("add_transaction.php", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                alert("Transaction added successfully!");
                transactionForm.reset();
                loadTransactions();
            } else {
                alert("Failed to add transaction: " + result.message);
            }
        } catch (error) {
            console.error("Error adding transaction:", error);
            alert("An error occurred while adding the transaction.");
        }
    });
});

// Function to load transactions into the table
async function loadTransactions() {
    const tableBody = document.querySelector("#transactionTable tbody");
    tableBody.innerHTML = ""; // Clear existing rows

    try {
        const response = await fetch("get_transactions.php");
        const transactions = await response.json();

        transactions.forEach((transaction) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${transaction.transactionID}</td>
                <td>${transaction.customerID}</td>
                <td>${transaction.employeeID}</td>
                <td>${transaction.transactionDate}</td>
                <td>${transaction.totalAmount}</td>
                <td>
                    <button class="delete-btn" data-id="${transaction.transactionID}">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });

        // Attach delete event listeners
        document.querySelectorAll(".delete-btn").forEach((button) => {
            button.addEventListener("click", async (event) => {
                const transactionID = event.target.dataset.id;
                await deleteTransaction(transactionID);
                loadTransactions();
            });
        });
    } catch (error) {
        console.error("Error loading transactions:", error);
        alert("An error occurred while loading transactions.");
    }
}

// Function to delete a transaction
async function deleteTransaction(transactionID) {
    try {
        const response = await fetch("delete_transaction.php", {
            method: "POST",
            body: JSON.stringify({ transactionID }),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const result = await response.json();

        if (result.success) {
            alert("Transaction deleted successfully!");
        } else {
            alert("Failed to delete transaction: " + result.message);
        }
    } catch (error) {
        console.error("Error deleting transaction:", error);
        alert("An error occurred while deleting the transaction.");
    }
}
