function foodTemplate(food, i) {
    return /* html */ `
<article id="article-food${i}" class="article-food">
    <img src="assets/img${food.img}" alt="margherita" />
    <div class="details-options-food palanquin-medium">
        <div class="title-price-food palanquin-semibold">
            <h2>${food.name}</h2>
            <p>${food.price}€</p>
        </div>
        <p>${food.ingredients}</p>
        <div class="options-food">
            <button class="add-to-basket border-radius-20" onclick="addToBasket(${i})">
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

<button id="btn-buy-now" class="palanquin-bold" onclick="confirmOrder()">Buy now (41,69€)</button>
`;
    } else {
        return /*html*/ `
<h4>Nothting here yet. </h4>
<p>
    Go ahead and choose something delicious!
</p>
<img src="assets/icons/shopping_cart.svg" alt="Basket Symbol" />

`;
    }
}


function itemInBasketTemplate(food, i) {
    return /*html*/ `
<section id="section-food${i}" class="section-food">
    <h3>1 x ${food.name}</h3>
    <div class="price-options-content">
        <div class="options-content">
            <button class="m-top-8">
                <img src="assets/icons/delete.svg" alt="delete" />
            </button>
            <span class="m-bottom-2 palanquin-semibold">1</span>
            <button class="m-top-2">+</button>
        </div>
        <span>${food.price}€</span>
    </div>
</section>
`;
}

function confirmTemplate() {
    return /*html*/ `

`;
}