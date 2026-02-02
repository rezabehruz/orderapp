const articleGroupFoodOneRef = document.getElementById("article-group-food-1");
const articleGroupFoodTwoRef = document.getElementById("article-group-food-2");

const basketContentRef = document.getElementById("article-basket-content");
const sectionPaymentRef = document.getElementById("section-payment");
const contentItemInBasketRef = document.getElementById("basket-food-content");

const myDialog = document.getElementById("my-confirm-dialog1");

let subtotalPriceRef, totalPriceRef, btnTotalPriceRef;
let articleGroupFoodOneRefDisplay = false;
let articleGroupFoodTwoRefDisplay = false;
let mobileBasket = false;

function renderFoods() {
  for (let i = 0; i < foods.length; i++) {
    if (foods[i].type == "pizza") {
      if (!articleGroupFoodOneRefDisplay) {
        articleGroupFoodOneRef.classList.remove("d-none");
        articleGroupFoodOneRefDisplay = true;
      }
      articleGroupFoodOneRef.innerHTML += foodTemplate(foods[i], i, formatPrice(foods[i].price));
    } else {
      if (!articleGroupFoodTwoRefDisplay) {
        articleGroupFoodTwoRef.classList.remove("d-none");
        articleGroupFoodTwoRefDisplay = true;
      }
      articleGroupFoodTwoRef.innerHTML += foodTemplate(foods[i], i, formatPrice(foods[i].price));
    }
  }
  renderBasket();
}

function renderBasket() {
  contentItemInBasketRef.innerHTML = "";

  if (basket.length > 0) {
    basketContentRef.classList.remove("d-none");
    sectionPaymentRef.innerHTML = basketTemplate();
    subtotalPriceRef = document.getElementById("subtotal-price");
    totalPriceRef = document.getElementById("total-price");
    btnTotalPriceRef = document.getElementById("btn-buy-now");

    renderItemsInBasket();
    document.getElementById("counter-container1").classList.add("counter-container");
  } else sectionPaymentRef.innerHTML = basketTemplateEmpty();
}

function renderItemsInBasket() {
  let subtotalPrice = 0;

  for (let i = 0; i < basket.length; i++) {
    contentItemInBasketRef.innerHTML += itemInBasketTemplate(basket[i], i, formatPrice(basket[i].price * basket[i].quantity));
    subtotalPrice += basket[i].price * basket[i].quantity;

    toggleBasketOptions(basket[i].quantity, i);
  }

  subtotalPriceRef.innerText = formatPrice(subtotalPrice);
  totalPriceRef.innerText = formatPrice(subtotalPrice + 4.99);
  btnTotalPriceRef.innerHTML = "Buy now (" + formatPrice(subtotalPrice + 4.99) + ")";
}

function toggleBasketOptions(quantity, i) {
  if (quantity == 1) {
    document.getElementById("btn-delete-1-" + i).classList.remove("d-none");
    document.getElementById("btn-delete-2-" + i).classList.add("d-none");
    document.getElementById("btn-subtraction" + i).classList.add("d-none");
  } else {
    document.getElementById("btn-delete-1-" + i).classList.add("d-none");
    document.getElementById("btn-delete-2-" + i).classList.remove("d-none");
    document.getElementById("btn-subtraction" + i).classList.remove("d-none");
  }
}

function addToBasket(i) {
  basket.unshift(foods[i]);

  renderBasket();

  document.getElementById(`btn-add-to-basket${i}`).classList.add("d-none");
  document.getElementById("added-plus-food" + i).classList.remove("d-none");
  document.getElementById("btn-added" + i).innerText = "Added " + basket[0].quantity;

  document.getElementById("item-in-basket-1").innerText = calcBasketItems();
}

function calcBasketItems() {
  let itemsInBasket = 0;
  for (let i = 0; i < basket.length; i++) {
    itemsInBasket += basket[i].quantity;
  }
  return itemsInBasket;
}

function confirmOrder() {
  showConfirmDialog();

  for (let i = 0; i < basket.length; i++) {
    const indexInFoods = foods.findIndex((element) => element.id == basket[i].id);
    foods[indexInFoods].quantity = 1;
    document.getElementById("added-plus-food" + indexInFoods).classList.add("d-none");
    document.getElementById("btn-add-to-basket" + indexInFoods).classList.remove("d-none");
  }
  basket.splice(this.length);

  if(mobileBasket) showMobileBasket();
  document.getElementById("counter-container1").classList.remove("counter-container");
  document.getElementById("item-in-basket-1").innerText = "";

  renderBasket();
}

function showConfirmDialog() {
  myDialog.showModal();
  myDialog.classList.add("my-confirm-dialog");

  setTimeout(closeDialog, 3000);

  basketContentRef.classList.add("d-none");
}

function closeDialog() {
  myDialog.close();
  myDialog.classList.remove("my-confirm-dialog");
}

function deleteFood(id) {
  const indexInBasket = basket.findIndex((element) => element.id == id);
  const indexInFoods = foods.findIndex((element) => element.id == id);
  foods[indexInFoods].quantity = 1;
  basket.splice(indexInBasket, 1);

  document.getElementById("added-plus-food" + indexInFoods).classList.add("d-none");
  document.getElementById("btn-add-to-basket" + indexInFoods).classList.remove("d-none");

  renderBasket();

  document.getElementById("item-in-basket-1").innerText = calcBasketItems();
}

function addFood(id) {
  const indexInBasket = basket.findIndex((element) => element.id == id);
  const indexInFoods = foods.findIndex((element) => element.id == id);

  basket[indexInBasket].quantity += 1;

  document.getElementById("btn-added" + indexInFoods).innerText = "Added " + basket[indexInBasket].quantity;

  renderBasket();

  document.getElementById("item-in-basket-1").innerText = calcBasketItems();
}

function subFood(id) {
  const indexInBasket = basket.findIndex((element) => element.id == id);
  const indexInFoods = foods.findIndex((element) => element.id == id);
  basket[indexInBasket].quantity -= 1;

  document.getElementById("btn-added" + indexInFoods).innerText = "Added " + basket[indexInBasket].quantity;

  renderBasket();

  document.getElementById("item-in-basket-1").innerText = calcBasketItems();
}

function formatPrice(number) {
  return number.toFixed(2).toString().replace(".", ",") + "€";
}

function showMobileBasket() {
  if (!mobileBasket) {
    mobileBasket = true;
    document.getElementById("article-basket-content").style.display = "flex";
    document.getElementById("article-food-content").style.display = "none";
    document.getElementsByTagName("header")[0].style.display = "none";
    document.getElementById("content-head-1").style.display = "none";
    document.getElementsByTagName("footer")[0].style.display = "none";
  } else {
    mobileBasket = false;
    document.getElementById("article-basket-content").style.display = "none";
    document.getElementById("article-food-content").style.display = "flex";
    document.getElementsByTagName("header")[0].style.display = "flex";
    document.getElementById("content-head-1").style.display = "flex";
    document.getElementsByTagName("footer")[0].style.display = "flex";
  }
}
