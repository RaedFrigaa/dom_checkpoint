// Select all inner product card-bodies
const products = document.querySelectorAll(".list-products .card .card-body");

// Select total price element
const totalPriceElement = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  let total = 0;
  products.forEach((product) => {
    const price = parseFloat(product.querySelector(".unit-price").textContent);
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  totalPriceElement.textContent = total + " $";
}

// Loop through each product to add event listeners
products.forEach((product) => {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantityElem = product.querySelector(".quantity");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const likeBtn = product.querySelector(".fa-heart");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    quantityElem.textContent = parseInt(quantityElem.textContent) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener("click", () => {
    let currentQty = parseInt(quantityElem.textContent);
    if (currentQty > 0) {
      quantityElem.textContent = currentQty - 1;
      updateTotal();
    }
  });

  // Delete product
  deleteBtn.addEventListener("click", () => {
    product.parentElement.remove(); // remove the outer .card-body
    updateTotal();
  });

  // Like product
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
    likeBtn.style.color = likeBtn.classList.contains("liked") ? "red" : "black";
  });
});

// Initialize total price
updateTotal();
