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
  const itemsInBasket = basket.length > 0 ? true : false;
  sectionPaymentRef.innerHTML = basketTemplate(itemsInBasket);

  if (itemsInBasket) renderItemsInBasket();
}

function renderItemsInBasket() {
  const subtotalPriceRef = document.getElementById("subtotal-price");
  const totalPriceRef = document.getElementById("total-price");
  const btnTotalPriceRef = document.getElementById("btn-buy-now");
  let subtotalPrice = 0;

  contentItemInBasketRef.innerHTML = "";

  for (let i = 0; i < basket.length; i++) {
    contentItemInBasketRef.innerHTML += itemInBasketTemplate(basket[i], i, formatPrice(basket[i].price * basket[i].quantity));
    subtotalPrice += basket[i].price * basket[i].quantity;
    if (basket[i].quantity == 1) {
      document.getElementById("btn-delete-1-" + i).classList.remove("d-none");
      document.getElementById("btn-delete-2-" + i).classList.add("d-none");
      document.getElementById("btn-subtraction" + i).classList.add("d-none");
    } else {
      document.getElementById("btn-delete-1-" + i).classList.add("d-none");
      document.getElementById("btn-delete-2-" + i).classList.remove("d-none");
      document.getElementById("btn-subtraction" + i).classList.remove("d-none");
    }

     document.getElementById("img-btn-delete-1-" + i).addEventListener("mouseover",deleteHover);
    // document.getElementById("img-btn-delete-1-" + i).addEventListener("mouseout", (event)=> console.log("from mouseout listener!"));
  }

  subtotalPriceRef.innerText = formatPrice(subtotalPrice);
  totalPriceRef.innerText = formatPrice(subtotalPrice + 4.99);
  btnTotalPriceRef.innerHTML = "Buy now (" + formatPrice(subtotalPrice + 4.99) +")";
}

function deleteHover(event){
  event.target.src = "/assets/icons/delete-hover.svg";
}

function addToBasket(i) {
  const basketContentRef = document.getElementById("article-basket-content");
  const btnAddToBasketRef = document.getElementById(`btn-add-to-basket${i}`);
  const btnAddedRef = document.getElementById(`btn-added${i}`);
  const btnPlusRef = document.getElementById(`btn-plus${i}`);


  if (basket.length > 0) {
    basket.unshift(foods[i]);
    renderItemsInBasket();
  } else {
    basket.unshift(foods[i]);
    renderBasket();
  }

  basketContentRef.classList.add("d-flex");
  btnAddToBasketRef.classList.add("d-none");
  btnAddedRef.classList.remove("d-none");
  document.getElementById("btn-added"+ i).innerText = "Added " + foods[i].quantity;
  btnPlusRef.classList.remove("d-none");
}

function confirmOrder() {
  myDialog.showModal();

  myDialog.classList.add("my-confirm-dialog");

  setTimeout(closeDialog, 3000);

  for(let i = 0; i < basket.length; i++){
    const indexInFoods = foods.findIndex(element => element.id == basket[i].id);
    if(indexInFoods) {
      document.getElementById("btn-added" + indexInFoods).classList.add("d-none");
      document.getElementById("btn-plus" + indexInFoods).classList.add("d-none");
      document.getElementById("btn-add-to-basket" + indexInFoods).classList.remove("d-none");
    }
  }

  basket.splice(this.length);

  renderBasket();
  contentItemInBasketRef.innerHTML = "";
}

function closeDialog() {
  myDialog.close();
  myDialog.classList.remove("my-confirm-dialog");
}

function deleteFood(id) {
  const indexInBasket = basket.findIndex(element => element.id == id);
  const indexInFoods = foods.findIndex(element => element.id == id);
  
  basket.splice(indexInBasket, 1);
  foods[indexInFoods].quantity = 1;
  document.getElementById("btn-added"+ indexInFoods).classList.add("d-none");
  document.getElementById("btn-plus"+ indexInFoods).classList.add("d-none");
  document.getElementById("btn-add-to-basket"+ indexInFoods).classList.remove("d-none");
  
  if (basket.length == 0){ 
    contentItemInBasketRef.innerHTML = "";
    renderBasket();
  } else renderItemsInBasket();
}

function addFood(id) {

  const indexInBasket = basket.findIndex(element => element.id == id);
  const indexInFoods = foods.findIndex(element => element.id == id);

  basket[indexInBasket].quantity += 1;

  document.getElementById("btn-added"+ indexInFoods).innerText = "Added " + basket[indexInBasket].quantity;

  renderItemsInBasket();
}

function subFood(id) {
  const indexInBasket = basket.findIndex(element => element.id == id);
  const indexInFoods = foods.findIndex(element => element.id == id);

  basket[indexInBasket].quantity -= 1;
  
  document.getElementById("btn-added"+ indexInFoods).innerText = "Added " + basket[indexInBasket].quantity;

  renderBasket();
}


function formatPrice(number){
    return number.toFixed(2).toString().replace(".", ",") + "€"; 
}
