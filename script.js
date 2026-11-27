
const totalBudget = 50000;

let expenses = [];

const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

function updateSummary() {
    const totalExpenses = expenses.reduce(
        (total, expense) => total + expense.amount, 0
    );

    const balance = totalBudget - totalExpenses;

    document.getElementById("budget").textContent =
        `KSh ${totalBudget.toLocaleString()}`;

    document.getElementById("expenses").textContent =
        `KSh ${totalExpenses.toLocaleString()}`;

    document.getElementById("balance").textContent =
        `KSh ${balance.toLocaleString()}`;

    document.getElementById("balance").style.color =
        balance < 0 ? "#dc2626" : "#15803d";
}

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach((expense, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(expense.name)}</td>
            <td>${escapeHTML(expense.category)}</td>
            <td>KSh ${expense.amount.toLocaleString()}</td>
            <td>
                <button class="delete-btn"
                    data-index="${index}">Delete</button>
            </td>
        `;

        expenseList.appendChild(row);
    });

    updateSummary();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("expense-name").value.trim();
    const amount = Number(
        document.getElementById("expense-amount").value
    );
    const category = document.getElementById("expense-category").value;

    if (!name || !category || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    expenses.push({
        name: name,
        amount: amount,
        category: category
    });

    displayExpenses();
    form.reset();
});

expenseList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const index = Number(event.target.dataset.index);
        expenses.splice(index, 1);
        displayExpenses();
    }
});

displayExpenses();
