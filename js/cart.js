const cartContainer=document.getElementById('cart-items');
const cartTotal=document.getElementById('cart-total');
const checkoutBtn=document.getElementById('checkout-btn');

function renderCart(){
  const cart=JSON.parse(localStorage.getItem('cart'))||[];
  if(cart.length===0){ cartContainer.innerHTML='<p>Your cart is empty.</p>'; cartTotal.textContent='0.00'; return; }
  cartContainer.innerHTML=cart.map((item,index)=>`<div class="cart-item">
    <img src="${item.image}" alt="${item.title}">
    <div>
      <h4>${item.title}</h4>
      <p>$${item.price}</p>
      <input type="number" min="1" value="${item.quantity}" data-index="${index}" class="qty">
      <button data-index="${index}" class="remove-btn">Remove</button>
    </div>
  </div>`).join('');
  updateTotal();
}

function updateTotal(){
  const cart=JSON.parse(localStorage.getItem('cart'))||[];
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  cartTotal.textContent=total.toFixed(2);
}

cartContainer.addEventListener('input',e=>{
  if(e.target.classList.contains('qty')){
    const index=e.target.dataset.index;
    const cart=JSON.parse(localStorage.getItem('cart'));
    cart[index].quantity=parseInt(e.target.value);
    localStorage.setItem('cart',JSON.stringify(cart));
    updateTotal();
  }
});

cartContainer.addEventListener('click',e=>{
  if(e.target.classList.contains('remove-btn')){
    const index=e.target.dataset.index;
    const cart=JSON.parse(localStorage.getItem('cart'));
    cart.splice(index,1);
    localStorage.setItem('cart',JSON.stringify(cart));
    renderCart();
  }
});

checkoutBtn.addEventListener('click',()=>{
  alert('Thank you for your simulated order!');
  localStorage.removeItem('cart');
  renderCart();
});

renderCart();
