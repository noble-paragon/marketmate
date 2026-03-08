function calculateProfit(){

let sales = document.getElementById("sales").value;

let expenses = document.getElementById("expenses").value;

let profit = sales - expenses;

document.getElementById("result").innerText =
"Estimated Profit: ₦" + profit;

let table = document.getElementById("historyTable");

let newRow = table.insertRow();

let cell1 = newRow.insertCell(0);
let cell2 = newRow.insertCell(1);
let cell3 = newRow.insertCell(2);

cell1.innerText = sales;
cell2.innerText = expenses;
cell3.innerText = profit;

}