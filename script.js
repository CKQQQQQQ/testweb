const productSelect = document.getElementById("productSelect");
const quantityInput = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");
const stockCount = document.getElementById("stockCount");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function calcTotal() {
  const price = Number(productSelect.value);
  const quantity = Math.max(1, Number(quantityInput.value) || 1);
  quantityInput.value = String(quantity);
  totalPrice.textContent = `¥${price * quantity}`;
}

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

productSelect.addEventListener("change", calcTotal);
quantityInput.addEventListener("input", calcTotal);

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const quantity = Math.max(1, Number(quantityInput.value) || 1);
  const currentStock = Number(stockCount.textContent);

  if (quantity > currentStock) {
    formMessage.textContent = "库存不足，请减少购买份数或联系客服。";
    formMessage.style.color = "#a12a20";
    return;
  }

  stockCount.textContent = String(currentStock - quantity);
  formMessage.textContent = "预订成功！客服将在 30 分钟内与您确认。";
  formMessage.style.color = "#1e5a2f";
});

calcTotal();
