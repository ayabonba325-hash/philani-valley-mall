const shops = [
 {name:"SUPERSPAR Mega Philani Valley",category:"Groceries",description:"A supermarket for everyday groceries, fresh produce and household essentials.",hours:"Mon–Sat 7:00–19:00 · Sun 7:00–18:00",image:"assets/logos/superspar-logo.webp",logo:true},
 {name:"TOPS at SPAR Mega Philani Valley",category:"Liquor",description:"Liquor retailer serving the local shopping community.",hours:"Mon–Fri 8:00–19:00 · Sat 8:00–17:00 · Sun 10:00–15:30",image:"assets/logos/tops-logo.webp",logo:true},
 {name:"Roots Butchery",category:"Food",description:"Meat cuts and pantry essentials. Promotional image supplied.",hours:"Mon–Sat 8:00–19:00 · Sun 8:00–18:00",image:"assets/shops/roots-butchery-promotion.webp"},
 {name:"KFC Philane Value Centre",category:"Food",description:"Fried chicken, meals and quick-service food.",hours:"Daily 8:00–21:00",image:"assets/shops/kfc-food.jpg"},
 {name:"Debonairs Pizza Philani Valley",category:"Food",description:"Pizza and takeaway favourites. Shopfront photograph supplied.",hours:"Daily 8:00–21:00",image:"assets/shops/debonairs-storefront.jpg"},
 {name:"PEP Durban Umlazi Philani Mall",category:"Fashion",description:"Clothing, homeware and lay-by services. Shop 8.",hours:"Mon–Tue, Thu–Sat 8:00–17:00 · Wed 9:00–17:00 · Sun 9:00–16:00",image:"assets/shops/pep-storefront.webp"},
 {name:"Clothing Junction Philani Valley",category:"Fashion",description:"Fashion and clothing retailer. Shop 10.",hours:"Mon–Sat 8:00–17:00 · Sun 9:00–16:00",image:"assets/shops/clothing-junction-storefront.webp"},
 {name:"Philanathi Pharmacy",category:"Health",description:"Pharmacy, wellness and skincare. Staff photograph supplied.",hours:"Please confirm current trading hours",phone:"031 578 3321",image:"assets/shops/philanathi-pharmacy-team.jpg"},
 {name:"L:T Furniture",category:"Home",description:"Furniture retailer; grand-opening graphic supplied.",hours:"Please confirm current trading hours",image:"assets/shops/lit-furniture-opening.webp"},
 {name:"Build it",category:"Home",description:"Building materials and hardware in the Mega Philani area. Exact mall location to be confirmed.",hours:"Please confirm current trading hours",image:"assets/logos/build-it-logo.webp",logo:true},
 {name:"Sandhu DIY",category:"Home",description:"Hardware and DIY supplies. Listing supplied for management confirmation.",hours:"Please confirm current trading hours"},
 {name:"EezyEeezy",category:"Home",description:"Animal feeds and domestic pet supplies. Tenant status to be confirmed.",hours:"Please confirm current trading hours"}
];
const directory = document.getElementById("shopDirectory");
if(directory){
 const search=document.getElementById("shopSearch"), filter=document.getElementById("shopFilter");
 const render=()=>{
  const q=search.value.toLowerCase(), cat=filter.value;
  const list=shops.filter(s=>(cat==="All"||s.category===cat)&&(s.name+" "+s.description+" "+s.category).toLowerCase().includes(q));
  directory.innerHTML=list.map(s=>`<article class="shop-card"><div class="shop-image ${s.logo?"logo":""}">${s.image?`<img src="${s.image}" alt="${s.name}" loading="lazy">`:`<div class="placeholder"><div><strong>Photo coming soon</strong><span>${s.name}</span></div></div>`}</div><div class="shop-content"><span class="tag">${s.category}</span><h3>${s.name}</h3><p>${s.description}</p><div class="shop-meta">${s.hours}${s.phone?`<br>Tel: ${s.phone}`:""}</div></div></article>`).join("") || `<p class="muted">No retailers match your search.</p>`;
 };
 search.addEventListener("input",render);filter.addEventListener("change",render);render();
}
const toggle=document.querySelector(".menu-toggle"), links=document.querySelector(".links");
if(toggle&&links)toggle.addEventListener("click",()=>links.classList.toggle("open"));
document.querySelectorAll(".year").forEach(el=>el.textContent=new Date().getFullYear());


// Gallery category filters and accessible image lightbox.
const galleryFilters = document.querySelectorAll('[data-gallery-filter]');
const galleryItems = document.querySelectorAll('.gallery-item[data-gallery-category]');
galleryFilters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.galleryFilter;
  galleryFilters.forEach(item => item.classList.toggle('active', item === button));
  galleryItems.forEach(item => {
    item.classList.toggle('is-hidden', category !== 'all' && item.dataset.galleryCategory !== category);
  });
}));
const lightbox = document.getElementById('galleryLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (lightboxImage) lightboxImage.src = '';
};
document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = button.dataset.fullImage;
  lightboxImage.alt = button.dataset.imageAlt || 'Philani Valley Mall gallery photograph';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}));
if (lightbox) {
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });
}
