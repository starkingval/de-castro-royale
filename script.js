let cart = [];

function addToCart(name, price){
  cart.push({name, price});
  document.getElementById("cartCount").innerText = cart.length;
}

function checkout(){
  let msg = "Order from De Castro Royale Kitchen:%0A%0A";
  let total = 0;

  cart.forEach(i => {
    msg += `- ${i.name} ₦${i.price}%0A`;
    total += i.price;
  });

  msg += `%0ATotal: ₦${total}`;

  window.open(`https://wa.me/2348136523181?text=${msg}`, "_blank");
}