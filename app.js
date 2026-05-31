const budgetInput = document.getElementById("budgetInput");
const budgetBtn = document.getElementById("budgetBtn");

const expenseTitle = document.getElementById("expenseTitle");
const expenseAmount = document.getElementById("expenseAmount");
const expenseBtn = document.getElementById("expenseBtn");

const budgetValue = document.getElementById("budgetValue");
const expenseValue = document.getElementById("expenseValue");
const balanceValue = document.getElementById("balanceValue");

const listContainer = document.getElementById("listContainer");

/* ==
   DEFAULT VALUES
== */

let budget = 100;
let expenses = 100;

budgetValue.textContent = budget;
expenseValue.textContent = expenses;
balanceValue.textContent = budget - expenses;

/* ==
   DEFAULT ITEMS
==*/

createExpense("net recharge", 90);
createExpense("Samosa", 10);

/* ==
   SET BUDGET
==*/

budgetBtn.addEventListener("click", () => {

    if (budgetInput.value === "") {
        alert("Please Enter Budget");
        return;
    }

    budget = Number(budgetInput.value);

    budgetValue.textContent = budget;

    updateBalance();

    budgetInput.value = "";
});

/* ==
   ADD EXPENSE
== */

expenseBtn.addEventListener("click", () => {

    const title = expenseTitle.value.trim();
    const amount = Number(expenseAmount.value);

    if (title === "" || amount <= 0) {
        alert("Please Enter Valid Data");
        return;
    }

    expenses += amount;

    expenseValue.textContent = expenses;

    updateBalance();

    createExpense(title, amount);

    expenseTitle.value = "";
    expenseAmount.value = "";
});

/*==
 EXPENSE FUNCTION
==*/

function createExpense(title, amount) {

    const item = document.createElement("div");

    item.classList.add("item");

    item.innerHTML = `
    
        <div class="left">
            <span class="title">${title}</span>
            <span class="amount">${amount}</span>
        </div>

        <div class="icons">

            <img
                src="./edit.png"
                alt="edit"
                class="edit"
            >

            <img
                src="./delete.png"
                alt="delete"
                class="delete"
            >

        </div>

    `;

    const deleteBtn = item.querySelector(".delete");
    const editBtn = item.querySelector(".edit");

    /* DELETE */

    deleteBtn.addEventListener("click", () => {

        expenses -= amount;

        expenseValue.textContent = expenses;

        updateBalance();

        item.remove();
    });

    /* EDIT */

    editBtn.addEventListener("click", () => {

        expenseTitle.value = title;
        expenseAmount.value = amount;

        expenses -= amount;

        expenseValue.textContent = expenses;

        updateBalance();

        item.remove();
    });

    listContainer.appendChild(item);
}

/* ==
   BALANCE
== */

function updateBalance() {

    const balance = budget - expenses;

    balanceValue.textContent = balance;
}