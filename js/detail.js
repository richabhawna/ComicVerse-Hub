const comicDetailContainer=document.getElementById('comic-detail');
const params=new URLSearchParams(window.location.search);
const comicId=params.get('id');
const comic=comics.find(c=>c.id===comicId);

if(comic){
  comicDetailContainer.innerHTML=`<div class="comic-detail-card">
    <img src="${comic.image}" alt="${comic.title}" class="zoom">
    <div class="comic-info">
      <h2>${comic.title}</h2>
      <p><strong>Publisher:</strong> ${comic.publisher}</p>
      <p><strong>Genre:</strong> ${comic.genre}</p>
      <p><strong>Price:</strong> $${comic.price}</p>
      <p>${comic.synopsis}</p>
      <button id="add-to-cart">Add to Cart</button>
    </div>
  </div>`;
  const img=document.querySelector('.zoom');
  img.addEventListener('mouseenter',()=>img.style.transform='scale(1.2)');
  img.addEventListener('mouseleave',()=>img.style.transform='scale(1)');
  document.getElementById('add-to-cart').addEventListener('click',()=>{ addToCart(comic); alert(`${comic.title} added to cart!`); });
}else{ comicDetailContainer.innerHTML='<p>Comic not found.</p>'; }

function addToCart(comic){
  let cart=JSON.parse(localStorage.getItem('cart'))||[];
  const existing=cart.find(item=>item.id===comic.id);
  if(existing){ existing.quantity+=1; } else { cart.push({...comic, quantity:1}); }
  localStorage.setItem('cart',JSON.stringify(cart));
}
