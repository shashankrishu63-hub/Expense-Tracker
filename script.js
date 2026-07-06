let total = 0;

function addExpense() {

    let desc = document.getElementById("desc").value;
    let amount = Number(document.getElementById("amount").value);

    if(desc === "" || amount <= 0){
        alert("Enter valid data");
        return;
    }

    let li = document.createElement("li");
    li.textContent = desc + " - ₹" + amount;

    document.getElementById("expenseList").appendChild(li);

    total += amount;

    document.getElementById("total").textContent = total;

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}