// Sticky Navbar
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('sticky', window.scrollY > 0);
});

// Hero Carousel
let slideIndex = 0;
const slides = document.querySelectorAll('.hero-carousel .slides img');
const totalSlides = slides.length;
function showSlide(index){ slides.forEach((s,i)=>s.style.display=i===index?'block':'none'); }
function nextSlide(){ slideIndex=(slideIndex+1)%totalSlides; showSlide(slideIndex);}
function prevSlide(){ slideIndex=(slideIndex-1+totalSlides)%totalSlides; showSlide(slideIndex);}
showSlide(slideIndex);
setInterval(nextSlide,5000);
document.querySelector('.hero-carousel .next').addEventListener('click', nextSlide);
document.querySelector('.hero-carousel .prev').addEventListener('click', prevSlide);

// Featured Sections
function populateSection(sectionId, filterFn){
  const container=document.getElementById(sectionId);
  const filtered=comics.filter(filterFn);
  container.innerHTML=filtered.map(c=>`<div class="comic-card">
    <a href="comic-detail.html?id=${c.id}">
      <img src="${c.image}" alt="${c.title}">
      <h4>${c.title}</h4>
      <p>$${c.price}</p>
    </a>
  </div>`).join('');
}
populateSection('new-releases', c=>true);
populateSection('popular-series', c=>c.publisher==='Marvel');
populateSection('publisher-spotlight', c=>['Marvel','DC','Image'].includes(c.publisher));
