window.addEventListener("click", function(event){
    const control = event.target.closest(".control");
    const counter = control.querySelector("[data-counter]");
    if(event.target.closest(".cart")&&parseInt(counter.innerText)===1&&event.target.dataset.action === "minus"){
        event.target.closest(".product").remove();
        toggleCartStatus();
        calcCartPrice();
    }
    if(event.target.dataset.action === "plus"){
        counter.innerText=++counter.innerText;
        calcCartPrice();
    }
    else if(event.target.dataset.action === "minus"&&parseInt(counter.innerText)>1){
        counter.innerText=--counter.innerText;
        calcCartPrice();
    }
});
window.addEventListener("click", function(event){
if(event.target.hasAttribute("data-cart")){
        const card = event.target.closest(".product");
        const productInfo = {
            id: card.dataset.id,
            imgSrc: card.querySelector(".product-img").getAttribute("src"),
            title:card.querySelector(".product-name").innerText,
            price:card.querySelector(".price").innerText,
            counter:card.querySelector("[data-counter]").innerText,
        };
        console.log(productInfo);
        const cartItemHTML=`<div class="product" data-id="${productInfo.id}">
                <img class="product-img" src="${productInfo.imgSrc}" alt="">
                <div class="sans center text-border white">
					<h4 class="s5 product-name">${productInfo.title}</h4>
					<p class="under-text s9">1 item.</p>
					<div class="row">
						<div class="row control">
							<div class="item controls-left" data-action="minus">-</div>
							<div class="item" data-counter>${productInfo.counter}</div>
							<div class="item controls-right" data-action="plus">+</div>
						</div>
						<div class="center price">
							${productInfo.price}
						</div>
					</div>
					</div>
            </div>`;
        const cart = document.querySelector(".cart");
        cart.insertAdjacentHTML("beforeend",cartItemHTML);
        toggleCartStatus();
        calcCartPrice();
    }
});
function toggleCartStatus(){
    const cart = document.querySelector(".cart");
    const cartEmptyBadge = document.querySelector(".empty");
    if(cart.children.length>0){
        cartEmptyBadge.classList.add("hidden");
    }else{
        cartEmptyBadge.classList.remove("hidden");
    }
}
function calcCartPrice(){
    const cart = document.querySelector(".cart");
    const priceElements = cart.querySelectorAll(".price");
    const totalPriceEl = document.querySelector(".cost");
    let priceTotal = 0;
    priceElements.forEach(function(item){
        const amountEl = item.closest(".product").querySelector("[data-counter]");
        priceTotal+=parseInt(item.innerText)*parseInt(amountEl.innerText);
    })
    totalPriceEl.innerText=priceTotal + " usd.";

}
