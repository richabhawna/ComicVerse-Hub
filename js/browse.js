const comicList=document.getElementById('comic-list');
const filterPublisher=document.getElementById('filter-publisher');
const sortComics=document.getElementById('sort-comics');

function renderComics(data){
  comicList.innerHTML=data.map(c=>`<div class="comic-card">
    <a href="comic-detail.html?id=${c.id}">
      <img src="${c.image}" alt="${c.title}">
      <h4>${c.title}</h4>
      <p>$${c.price}</p>
    </a>
  </div>`).join('');
}

function updateBrowse(){
  let filtered=comics;
  const publisher=filterPublisher.value;
  if(publisher!=='all'){ filtered=filtered.filter(c=>c.publisher===publisher);}
  const sort=sortComics.value;
  filtered.sort((a,b)=>{
    if(sort==='price-asc') return a.price-b.price;
    if(sort==='price-desc') return b.price-a.price;
    if(sort==='title-asc') return a.title.localeCompare(b.title);
    if(sort==='title-desc') return b.title.localeCompare(a.title);
    return 0;
  });
  renderComics(filtered);
}

filterPublisher.addEventListener('change', updateBrowse);
sortComics.addEventListener('change', updateBrowse);
updateBrowse();
