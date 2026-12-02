
// LAMOI FARM MANAGEMENT SYSTEM

// GET HTML ELEMENTS
const milkForm = document.getElementById("milkForm");
const milkList = document.getElementById("milkList");
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const cropForm = document.getElementById("cropForm");
const cropList = document.getElementById("cropList");
const savingsForm = document.getElementById("savingsForm");

// LOAD SAVED INFORMATION
let milkRecords = JSON.parse(
    localStorage.getItem("lamoiMilk") || "[]"
);

let expenses = JSON.parse(
    localStorage.getItem("lamoiExpenses") || "[]"
);

let crops = JSON.parse(
    localStorage.getItem("lamoiCrops") || "[]"
);

let savings = Number(
    localStorage.getItem("lamoiSavings") || 0
);

let savingsGoal = Number(
    localStorage.getItem("lamoiGoal") || 0
);


// 1. DAIRY MANAGEMENT

function displayMilk() {
    milkList.innerHTML = "";

    let totalMilk = 0;

    milkRecords.forEach((record, index) => {
        totalMilk += record.amount;

        const row = document.createElement("tr");

        const cow = document.createElement("td");
        cow.textContent = record.cow;

        const time = document.createElement("td");
        time.textContent = record.time;

        const amount = document.createElement("td");
        amount.textContent = record.amount + " Litres";

        row.append(cow, time, amount);
        milkList.appendChild(row);
    });

    document.getElementById("milkTotal").textContent =
        totalMilk.toLocaleString() + " Litres";
}

milkForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cow = document.getElementById("cowName").value.trim();

    const time = document.getElementById("milkingTime").value;

    const amount = Number(
        document.getElementById("milkAmount").value
    );

    if (!cow || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid milk details.");
        return;
    }

    milkRecords.push({
        cow: cow,
        time: time,
        amount: amount
    });

    localStorage.setItem(
        "lamoiMilk",
        JSON.stringify(milkRecords)
    );

    milkForm.reset();
    displayMilk();
});


// 2. EXPENSE MANAGEMENT

function displayExpenses() {
    expenseList.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent = expense.name;

        const category = document.createElement("td");
        category.textContent = expense.category;

        const amount = document.createElement("td");
        amount.textContent =
            "KSh " + expense.amount.toLocaleString();

        const action = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            expenses.splice(index, 1);
            saveExpenses();
        });

        action.appendChild(deleteButton);

        row.append(name, category, amount, action);
        expenseList.appendChild(row);
    });

    document.getElementById("totalExpenses").textContent =
        "KSh " + total.toLocaleString();
}

function saveExpenses() {
    localStorage.setItem(
        "lamoiExpenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("expenseName").value.trim();

    const category = document.getElementById("expenseCategory").value;

    const amount = Number(
        document.getElementById("expenseAmount").value
    );

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    expenses.push({
        name: name,
        category: category,
        amount: amount
    });

    saveExpenses();
    expenseForm.reset();
});


// 3. MAIZE CROP RECORDS

function displayCrops() {
    cropList.innerHTML = "";

    crops.forEach(crop => {
        const item = document.createElement("li");

        item.textContent =
            crop.field + " | " +
            crop.variety + " | Planted: " +
            crop.date;

        cropList.appendChild(item);
    });
}

cropForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const field = document.getElementById("fieldName").value.trim();

    const date = document.getElementById("plantingDate").value;

    const variety = document.getElementById("seedVariety").value.trim();

    if (!field || !date || !variety) {
        alert("Please complete all crop details.");
        return;
    }

    crops.push({
        field: field,
        date: date,
        variety: variety
    });

    localStorage.setItem(
        "lamoiCrops",
        JSON.stringify(crops)
    );

    cropForm.reset();
    displayCrops();
});


// 4. SAVINGS MANAGEMENT

function displaySavings() {
    document.getElementById("savingsTotal").textContent =
        "KSh " + savings.toLocaleString();

    document.getElementById("savingsProgress").textContent =
        "KSh " + savings.toLocaleString() +
        " saved out of KSh " + savingsGoal.toLocaleString();

    let percentage = savingsGoal > 0
        ? Math.min((savings / savingsGoal) * 100, 100)
        : 0;

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

savingsForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const goal = Number(
        document.getElementById("savingsGoal").value
    );

    const amount = Number(
        document.getElementById("savingsAmount").value
    );

    if (!Number.isFinite(goal) || goal <= 0 ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid savings amounts.");
        return;
    }

    savingsGoal = goal;
    savings += amount;

    localStorage.setItem("lamoiSavings", savings);
    localStorage.setItem("lamoiGoal", savingsGoal);

    savingsForm.reset();
    displaySavings();
});


// 5. LOAD ALL RECORDS WHEN WEBSITE OPENS

displayMilk();
displayExpenses();
displayCrops();
displaySavings();
