let budget = 0;
let totalSpent = 0;
let items = JSON.parse(localStorage.getItem('items')) || []

function setBudget() {
    budget = Number(document.getElementById("budget").value);

    if (budget <= 0) {
        alert("Enter a valid budget");
    } else {
        document.getElementById("remaining").innerHTML = budget - totalSpent;
        alert("Budget set successfully");
    }
}

function addItem() {
    let name = document.getElementById("itemName").value;
    let price = Number(document.getElementById("price").value);

    if (name == "" || price <= 0) {
        alert("Enter a valid item and price");
    } else if (budget == 0 || totalSpent + price > budget) {
        alert("Item exceeds your budget");
    } else {
        items.push({name: name, price: price});
        localStorage.setItem('items',JSON.stringify(items) )
        totalSpent = totalSpent + price;

        let output = "";

        for (let i = 0; i < items.length; i++) {
            output += "<li>" + items[i].name + " - ₦" + items[i].price + "</li>";
        }

        document.getElementById("basket").innerHTML = output;
        document.getElementById("total").innerHTML = totalSpent;
        document.getElementById("remaining").innerHTML = budget - totalSpent;

        document.getElementById("itemName").value = "";
        document.getElementById("price").value = "";
    }
}