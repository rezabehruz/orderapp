const articleGroupFoodOneRef = document.getElementById("article-group-food-1");
const articleGroupFoodTwoRef = document.getElementById("article-group-food-2");

const sectionPaymentRef = document.getElementById("section-payment");
const contentItemInBasketRef = document.getElementById("basket-food-content");

const myDialog = document.getElementById("my-confirm-dialog1");

function renderFoods() {
  for (let i = 0; i < foods.length; i++) {
    let articleGroupFoodOneRefDisplay = false;
    let articleGroupFoodTwoRefDisplay = false;
    if (foods[i].type == "pizza") {
      if (!articleGroupFoodOneRefDisplay) {
        articleGroupFoodOneRef.classList.remove("d-none");
        articleGroupFoodOneRefDisplay = true;
      }
      articleGroupFoodOneRef.innerHTML += foodTemplate(foods[i], i);
    } else {
      if (!articleGroupFoodTwoRefDisplay) {
        articleGroupFoodTwoRef.classList.remove("d-none");
        articleGroupFoodTwoRefDisplay = true;
      }
      articleGroupFoodTwoRef.innerHTML += foodTemplate(foods[i], i);
    }
  }
  renderBasket();
}

function renderBasket() {
  const itemsInBasket = basket.length > 0 ? true : false;
  sectionPaymentRef.innerHTML = basketTemplate(itemsInBasket);

  if (itemsInBasket) renderItemsInBasket();
}

function renderItemsInBasket() {
  const subtotalPriceRef = document.getElementById("subtotal-price");
  const totalPriceRef = document.getElementById("total-price");
  const btnTotalPriceRef = document.getElementById("btn-buy-now");
  let subtotalPrice = 0;
  let totalPrice = 0;

  contentItemInBasketRef.innerHTML = "";

  for (let i = 0; i < basket.length; i++) {
    contentItemInBasketRef.innerHTML += itemInBasketTemplate(basket[i], i);
    subtotalPrice += basket[i].price;
  }

  totalPrice =
    (subtotalPrice + 4.99).toFixed(2).toString().replace(".", ",") + "€";
  subtotalPrice = subtotalPrice.toFixed(2).toString().replace(".", ",") + "€";

  subtotalPriceRef.innerText = subtotalPrice;
  totalPriceRef.innerText = totalPrice;
  btnTotalPriceRef.innerHTML = `Buy now (${totalPrice})`;
}

function addToBasket(i) {
  if (basket.length > 0) {
    basket.unshift(foods[i]);
    renderItemsInBasket();
  } else {
    basket.unshift(foods[i]);
    renderBasket();
  }
}


function confirmOrder() {
    myDialog.showModal();

    myDialog.classList.add("my-confirm-dialog");

    setTimeout(closeDialog, 3000);
}

function closeDialog(){

    myDialog.close();   
    myDialog.classList.remove("my-confirm-dialog");
    
    basket.splice(this.length);

    renderBasket();
    contentItemInBasketRef.innerHTML = "";
    
}
