function chooseDrink(flavor) {
  const drinkSelect = document.getElementById("drink");
  drinkSelect.value = flavor;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

const orderForm = document.getElementById("orderForm");
const receipt = document.getElementById("receipt");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();
  const customerNumber = document.getElementById("customerNumber").value.trim();
  const drink = document.getElementById("drink").value;
  const sizeSelect = document.getElementById("size");
  const size = sizeSelect.options[sizeSelect.selectedIndex].text;
  const sizeFee = Number(sizeSelect.value);
  const sugar = document.getElementById("sugar").value;
  const ice = document.getElementById("ice").value;
  const quantity = Number(document.getElementById("quantity").value);
  const payment = document.getElementById("payment").value;
  const drinkCard = Array.from(document.querySelectorAll(".drink"))
    .find(function (card) {
      return card.querySelector("h3").textContent === drink;
    });
  const basePrice = drinkCard ? Number(drinkCard.dataset.price) : 0;
  const total = (basePrice + sizeFee) * quantity;

  receipt.hidden = false;
  receipt.textContent =
    "BOBA KA TEA RECEIPT\n" +
    "------------------------\n" +
    "Customer: " + customerName + "\n" +
    "Number: " + customerNumber + "\n" +
    "Drink: " + drink + "\n" +
    "Size: " + size + "\n" +
    "Sugar: " + sugar + "\n" +
    "Ice: " + ice + "\n" +
    "Quantity: " + quantity + "\n" +
    "Payment: " + payment + "\n" +
    "------------------------\n" +
    "Total: ₱" + total;
});
