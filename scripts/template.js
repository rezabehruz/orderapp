function foodTemplate(food, i, price) {
    return /* html */ `
<article id="article-food${i}" class="article-food">
    <img src="assets/img${food.img}" alt="margherita" />
    <div class="details-options-food palanquin-medium">
        <div class="title-ingredients-food">
            <h2 class="palanquin-semibold">${food.name}</h2>
            <p>${food.ingredients}</p>
        </div>
        <div class="price-options-food">
            <span class="palanquin-semibold">${price}</span>

            <div id="added-plus-food${i}" class="added-plus-food d-none">
                <button id="btn-added${i}" class="btn-added border-radius-20"> Added ${food.quantity} </button>
                <button id="btn-plus${i}" class="btn-plus border-radius-8" onclick="addFood('${food.id}',${i})"> + </button>
            </div>

            <button id="btn-add-to-basket${i}" class="btn-add-to-basket border-radius-20" onclick="addToBasket(${i})">
                Add to basket
            </button>

        </div>
    </div>
</article>
`;
}

function basketTemplate(itemsInBasket) {
    if (itemsInBasket) {
        return /*html*/ `
<table>
    <tr>
        <th>Subtotal</th>
        <td id="subtotal-price"></td>
    </tr>
    <tr>
        <th class="p-bottom-10">Delivery fee</th>
        <td id="deliveryFee" class="p-bottom-10">4,99€</td>
    </tr>

    <tr class="palanquin-bold row-total">
        <th class="p-top-5">Total</th>
        <td id="total-price" class="p-top-5"></td>
    </tr>
</table>

<button id="btn-buy-now" class="palanquin-bold" onclick="confirmOrder()">Buy now (€)</button>
`;
    } else {
        return /*html*/ `
<h4> Nothing here yet. </h4>
<p> Go ahead and choose something delicious! </p>
<img src="assets/icons/shopping_cart.svg" alt="Basket Symbol" />

`;
    }
}

function itemInBasketTemplate(food, i, price) {
    return /*html*/ `
<section id="section-food${i}" class="section-food">
    <div class="header-content">
        <h3>${food.quantity} x ${food.name}</h3>
        <button id="btn-delete-2-${i}" class="btn-delete-2 d-none" onclick="deleteFood('${food.id}')"><img src="assets/icons/delete.svg" alt="delete" /></button>
    </div>
    <div class="price-options-content">
        <div class="options-content">
            <button id="btn-subtraction${i}" class="d-none p-right-2" onclick="subFood('${food.id}')">-</button>
            <button id="btn-delete-1-${i}" class="btn-delete-1 m-top-4" onclick="deleteFood('${food.id}')">
                <img id="img-btn-delete-1-${i}" src="assets/icons/delete.svg" alt="delete" />
            </button>
            <span class="m-bottom-2 palanquin-semibold">${food.quantity}</span>
            <button class="m-top-2" onclick="addFood('${food.id}')">+</button>
        </div>
        <span>${price}</span>
    </div>
</section>
`;
}