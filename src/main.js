// import "./style/style.css";
// import { setupCounter } from "./counter.js";

// document.querySelector("#app").innerHTML = `
// `;

// setupCounter(document.querySelector("#counter"));

let products = [
  {
    id: 1,
    title: "همبرگر مخصوص",
    price: 10000,
    count: 0,
    total: 0,
  },
  {
    id: 2,
    title: "همبرگر معمولی",
    price: 8000,
    count: 0,
    total: 0,
  },
  {
    id: 3,
    title: " همبرگر مخصوص قارچ و پنیر",
    price: 20000,
    count: 0,
    total: 0,
  },
  {
    id: 4,
    title: "همبرگر معمولی با قارچ و پنیر",
    price: 10000,
    count: 0,
    total: 0,
  },
  {
    id: 5,
    title: "سیب زمینی سرخ کرده",
    price: 10000,
    count: 0,
    total: 0,
  },
  {
    id: 6,
    title: "سیب زمینی سرخ کرده ویژه",
    price: 25000,
    count: 0,
    total: 0,
  },
  {
    id: 7,
    title: "نوشابه",
    price: 5000,
    count: 0,
    total: 0,
  },
  {
    id: 8,
    title: "نوشابه رژیمی",
    price: 6000,
    count: 0,
    total: 0,
  },
  {
    id: 9,
    title: "سالاد سزار",
    price: 25000,
    count: 0,
    total: 0,
  },
  {
    id: 10,
    title: "سالاد فصل",
    price: 8000,
    count: 0,
    total: 0,
  },
];

function showProducts(products) {
  let menu = document.getElementById("food-grid");
  menu.innerHTML = "";
  products.map((item) => menu.appendChild(createFoodItemElement(item)));
}

showProducts(products);

function createFoodItemElement(foodItem) {
  let foodDiv = document.createElement("div");
  foodDiv.classList.add("food");

  let detailDiv = createDetailDiv(foodItem);
  detailDiv.classList.add("detail");

  let totalDiv = document.createElement("div");
  totalDiv.classList.add("detail-total");
  totalDiv.setAttribute("id", "total-" + foodItem.id);
  totalDiv.innerText = foodItem.total + " " + "تومان";

  foodDiv.appendChild(detailDiv);
  foodDiv.appendChild(totalDiv);

  return foodDiv;
}

function plusMinusFoodItem(foodItem, isPlus) {
  let countDiv = document.getElementById("count-" + foodItem.id);
  let totalDiv = document.getElementById("total-" + foodItem.id);
  let count = +countDiv.innerText;
  if (isPlus) {
    count++;
  } else {
    if (count > 0) {
      count--;
    }
  }
  let total = +totalDiv.innerText;
  total = foodItem.price * count;
  countDiv.innerText = count;
  totalDiv.innerText = total;
  foodItem.total = total;
  foodItem.count = count;
  updateProducts(foodItem);
  updateTotalOrdersAmount();
  resetDiscountAndDiscountInput();
}

function resetDiscountAndDiscountInput() {
  document.getElementById("discount").innerText = 0 + " " + "تومان";
  document.getElementById("discount-input").value = "";
}

function updateProducts(foodItem) {
  products = products.map((obj) => {
    if (obj.id === foodItem.id) {
      return { ...obj, total: foodItem.total, count: foodItem.count };
    }
    return obj;
  });
}

function updateTotalOrdersAmount() {
  let totalOrdersAmount = document.getElementById("total-orders-amount");
  const sumOfTotal = products.reduce(
    (accumulator, currentValue) => accumulator + currentValue.total,
    0
  );
  totalOrdersAmount.innerText = sumOfTotal + " " + "تومان";
  let serviceFeeAndCommission = updateServiceFeeAndCommission(sumOfTotal);
  updatePayableFinalAmount(serviceFeeAndCommission + sumOfTotal);
}

function updatePayableFinalAmount(sum) {
  let payableFinalAmount = document.getElementById("payable-final-amount");
  payableFinalAmount.innerText = sum + " " + "تومان";
}

function updateServiceFeeAndCommission(sumOfTotal) {
  let serviceFeeAndCommission = document.getElementById(
    "service-fee-and-commission"
  );
  let serviceFeeAndCommissionAmount = sumOfTotal * 0.09;
  serviceFeeAndCommission.innerText =
    serviceFeeAndCommissionAmount + " " + "تومان";
  return serviceFeeAndCommissionAmount;
}

function createQuantifierDiv(foodItem) {
  let quantifierDiv = document.createElement("div");
  quantifierDiv.classList.add("quantifier");

  let plusDiv = document.createElement("div");
  plusDiv.classList.add("plus-btn");
  plusDiv.setAttribute("id", "plus-" + foodItem.id);
  plusDiv.innerText = "+";
  plusDiv.addEventListener("click", () => plusMinusFoodItem(foodItem, true));

  let countDiv = document.createElement("div");
  countDiv.classList.add("count");
  countDiv.setAttribute("id", "count-" + foodItem.id);
  countDiv.innerText = foodItem.count;

  let minusDiv = document.createElement("div");
  minusDiv.classList.add("minus-btn");
  minusDiv.setAttribute("id", "minus-" + foodItem.id);
  minusDiv.innerText = "-";
  minusDiv.addEventListener("click", () => plusMinusFoodItem(foodItem, false));

  quantifierDiv.appendChild(plusDiv);
  quantifierDiv.appendChild(countDiv);
  quantifierDiv.appendChild(minusDiv);

  return quantifierDiv;
}

function createColDetailDiv(foodItem) {
  let colDetailDiv = document.createElement("div");
  colDetailDiv.classList.add("col-detail");

  let titleDiv = document.createElement("div");
  titleDiv.innerText = foodItem.title;

  let priceDiv = document.createElement("div");
  priceDiv.innerText = foodItem.price + " " + "تومان";

  let quantifierDiv = createQuantifierDiv(foodItem);

  colDetailDiv.appendChild(titleDiv);
  colDetailDiv.appendChild(priceDiv);
  colDetailDiv.appendChild(quantifierDiv);

  return colDetailDiv;
}

function getImageSource(title) {
  let sourceLiteral = "./src/assets/images/";
  if (title.includes("همبرگر")) {
    return sourceLiteral + "burger.jpg";
  }
  if (title.includes("سیب زمینی")) {
    return sourceLiteral + "french_fries.png";
  }
  if (title.includes("سالاد")) {
    return sourceLiteral + "salad.png";
  }
  if (title.includes("نوشابه")) {
    return sourceLiteral + "soda.png";
  }
}

function createDetailDiv(foodItem) {
  let detailDiv = document.createElement("div");
  detailDiv.classList.add("detail");

  let imageDiv = document.createElement("div");
  imageDiv.classList.add("detail-image");
  let image = document.createElement("img");
  let imageSource = getImageSource(foodItem.title);

  image.src = imageSource;
  imageDiv.appendChild(image);

  let colDetailDiv = createColDetailDiv(foodItem);

  detailDiv.appendChild(imageDiv);
  detailDiv.appendChild(colDetailDiv);

  return detailDiv;
}

let tick = document.getElementById("tick");

tick.addEventListener("click", () => applyDiscount());

function applyDiscount() {
  let discountInput = document.getElementById("discount-input");
  let discountDiv = document.getElementById("discount");
  switch (discountInput.value) {
    case "gold": {
      calculateDiscount(0.2);
      break;
    }
    case "silver": {
      calculateDiscount(0.15);
      break;
    }
    case "bronze": {
      calculateDiscount(0.1);
      break;
    }
    default:
      discountDiv.innerText = "شامل تخفیف نمی شوید";
  }
}

function calculateDiscount(rate) {
  let payableFinalAmountDiv = document.getElementById("payable-final-amount");
  let matches = payableFinalAmountDiv.innerText.match(/(\d+)/);
  let payableFinalAmount = matches[0];
  let discountDiv = document.getElementById("discount");
  let discount = payableFinalAmount * rate;
  discountDiv.innerText = discount;
  payableFinalAmountDiv.innerText = payableFinalAmount - discount;
}

let reservation = document.getElementById("reservation");

reservation.addEventListener("click", () => reset());

function reset() {
  products = products.map((obj) => {
    return { ...obj, total: 0, count: 0 };
  });
  showProducts(products);
  document.getElementById("payable-final-amount").innerText = 0 + " " + "تومان";
  document.getElementById("total-orders-amount").innerText = 0 + " " + "تومان";
  document.getElementById("discount").innerText = 0 + " " + "تومان";
  document.getElementById("service-fee-and-commission").innerText =
    0 + " " + "تومان";
  document.getElementById("discount-input").value = "";
}
