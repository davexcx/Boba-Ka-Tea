document.addEventListener("DOMContentLoaded", function() {

    const prices = {
        "Classic Milk Tea": 80,
        "Strawberry Milk Tea": 90,
        "Dark Chocolate Milk Tea": 95,
        "Matcha Milk Tea": 100,
        "Okinawa Milk Tea": 96,
        "Hazelnut Milk Tea": 93,
        "Caramel Milk Tea": 91,
        "Taro Milk Tea": 92,
        "Wintermelon Milk Tea": 97,
        "Honeydew Milk Tea": 94,
        "Manggo Milk Tea": 95,
        "Cookies and Cream Milk Tea": 95,
        "Avocado Milk Tea": 95,
        "Choco Kisses Milk Tea": 89,
        "Chocolate Milk Tea": 90,
        "Cheese Cake Milk Tea": 95,
        "Mango Fruit Tea": 100,
        "Blueberry Fruit Tea": 87,
        "Lychee Fruit Tea": 92,
        "Strawberry Fruit Tea": 92,
        "Kiwi Fruit Tea": 90,
        "Green Apple Fruit Tea": 95,
        "Passion Fruit Tea": 96,
        "Watermelon Fruit Tea": 97,
        "Lemon Fruit Tea": 91,
        "Honey Peach Fruit Tea": 93
    };

    const form = document.getElementById("orderForm");
    const receipt = document.getElementById("receipt");

    window.chooseDrink = function(name) {
        document.getElementById("drink").value = name;
        document.getElementById("order").scrollIntoView({
            behavior: "smooth"
        });
    };

    if (!form || !receipt) {
        console.log("Check orderForm and receipt IDs in HTML.");
        return;
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const customer = document.getElementById("customer").value.trim();
        const drink = document.getElementById("drink").value;
        const size = Number(document.getElementById("size").value);
        const sugar = document.getElementById("sugar").value;
        const ice = document.getElementById("ice").value;
        const quantity = Number(document.getElementById("quantity").value);
        const payment = document.getElementById("payment").value;

        if (customer === "" || drink === "") {
            alert("Please complete your order!");
            return;
        }

        if (!prices[drink] || quantity < 1 || !Number.isInteger(quantity)) {
            alert("Please enter a valid order!");
            return;
        }

        const unitPrice = prices[drink] + size;
        const total = unitPrice * quantity;

        const sizeName = size === 0 ? "Regular" :
                         size === 20 ? "Large" : "Extra Large";

        receipt.textContent =
            "================================\n" +
        "   BOBA KA TEA\n" +
     "      ORDER RECEIPT\n" +
            "================================\n\n" +
            "Customer: " + customer + "\n" +
            "Milk Tea: " + drink + "\n" +
            "Cup Size: " + sizeName + "\n" +
            "Sugar Level: " + sugar + "\n" +
            "Ice Level: " + ice + "\n" +
            "Quantity: " + quantity + "\n" +
            "Price per Cup: P" + unitPrice.toFixed(2) + "\n" +
            "Payment Method: " + payment + "\n\n" +
            "--------------------------------\n" +
            "TOTAL: P" + total.toFixed(2) + "\n" +
            "================================\n\n" +
            "Thank you for ordering at\n" +
            "Boba Ka Tea!";

        receipt.hidden = false;

        receipt.scrollIntoView({
            behavior: "smooth"
        });
    });

});