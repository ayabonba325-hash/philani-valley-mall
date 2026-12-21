const stores = [
 {id:"superspar",name:"SUPERSPAR Mega Philani Valley",category:"Groceries",description:"Main supermarket offering groceries and everyday household essentials.",shop:"",hours:["Monday–Saturday: 7:00 AM–7:00 PM","Sunday: 7:00 AM–6:00 PM"],image:"assets/shops/superspar.jpg",symbol:"SP"},
 {id:"tops",name:"TOPS at SPAR Mega Philani Valley",category:"Liquor",description:"Liquor retailer associated with the SUPERSPAR at Philani Valley.",shop:"",hours:["Monday–Friday: 8:00 AM–7:00 PM","Saturday: 8:00 AM–5:00 PM","Sunday: 10:00 AM–3:30 PM"],image:"assets/shops/tops.jpg",symbol:"TP"},
 {id:"roots",name:"Roots Butchery",category:"Butchery",description:"Butchery offering meat cuts and pantry items.",shop:"",hours:["Monday–Saturday: 8:00 AM–7:00 PM","Sunday: 8:00 AM–6:00 PM"],image:"assets/shops/roots-butchery.jpg",symbol:"RB"},
 {id:"kfc",name:"KFC Philane Value Centre",category:"Food & Takeaways",description:"Fried chicken, meals and takeaway options.",shop:"",hours:["Monday–Sunday: 8:00 AM–9:00 PM"],image:"assets/shops/kfc.jpg",symbol:"KFC"},
 {id:"debonairs",name:"Debonairs Pizza Philani Valley",category:"Food & Takeaways",description:"Pizza and takeaway/delivery options.",shop:"Shop 22",hours:["Monday–Sunday: 8:00 AM–9:00 PM"],image:"assets/shops/debonairs.jpg",symbol:"DP"},
 {id:"pep",name:"PEP Durban Umlazi Philani Mall",category:"Clothing & Footwear",description:"Family clothing, homeware and lay-by services.",shop:"Shop 8",hours:["Monday, Tuesday, Thursday–Saturday: 8:00 AM–5:00 PM","Wednesday: 9:00 AM–5:00 PM","Sunday: 9:00 AM–4:00 PM"],image:"assets/shops/pep.jpg",symbol:"PEP"},
 {id:"clothing-junction",name:"CLOTHING JUNCTION PHILANI VALLEY",category:"Clothing & Footwear",description:"Clothing retailer at Philani Valley Mall.",shop:"Shop 10",hours:["Monday–Saturday: 8:00 AM–5:00 PM","Sunday: 9:00 AM–4:00 PM"],image:"assets/shops/clothing-junction.jpg",symbol:"CJ"},
 {id:"philanathi",name:"Philanathi Pharmacy",category:"Health & Beauty",description:"Pharmacy, wellness and skincare services.",shop:"",phone:"031 578 3321",hours:["Trading hours to be confirmed"],image:"assets/shops/philanathi-pharmacy.jpg",symbol:"PH"},
 {id:"lit-furniture",name:"LIT Furniture",category:"Home & Furniture",description:"Furniture outlet reported as a recently opened tenant. Confirm current details with management.",shop:"",hours:["Trading hours to be confirmed"],image:"assets/shops/lit-furniture.jpg",symbol:"LF"},
 {id:"build-it",name:"Build it",category:"Hardware & DIY",description:"Building materials and hardware retailer in the adjacent Mega Philani area. Confirm its exact relationship to the mall before publication.",shop:"Adjacent / Mega Philani area",hours:["Trading hours to be confirmed"],image:"assets/shops/build-it.jpg",symbol:"BI"},
 {id:"sandhu-diy",name:"Sandhu DIY",category:"Hardware & DIY",description:"Hardware and DIY supplies.",shop:"",hours:["Trading hours to be confirmed"],image:"assets/shops/sandhu-diy.jpg",symbol:"SD"},
 {id:"eezyeezy",name:"EezyEeezy",category:"Pets & Supplies",description:"Animal feeds and domestic pet supplies; tenant announcement should be reconfirmed.",shop:"",hours:["Trading hours to be confirmed"],image:"assets/shops/eezyeezy.jpg",symbol:"EE"}
];

const grid = document.getElementById("storeGrid");
const search = document.getElementById("storeSearch");
const filters = document.getElementById("categoryFilters");
const count = document.getElementById("resultsCount");
const empty = document.getElementById("emptyState");
const categories = ["All stores", ...new Set(stores.map(s=>s.category))];
let activeCategory = "All stores";

function renderFilters(){
 filters.innerHTML = categories.map(c=>`<button class="filter-btn ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
 filters.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;renderFilters();renderStores();}));
}
function renderStores(){
 const term=search.value.trim().toLowerCase();
 const visible=stores.filter(s=>(activeCategory==="All stores"||s.category===activeCategory)&&[s.name,s.category,s.description,s.shop].join(" ").toLowerCase().includes(term));
 count.textContent=`${visible.length} ${visible.length===1?"business":"businesses"}`;
 empty.hidden=visible.length!==0;
 grid.innerHTML=visible.map(s=>`<article class="store-card" tabindex="0" role="button" aria-label="View ${s.name}" data-id="${s.id}">
  <div class="store-top"><span class="store-symbol">${s.symbol}</span><span class="store-arrow">↗</span></div>
  <div class="store-category">${s.category}</div><h3>${s.name}</h3><div class="store-sub">${s.description}</div>
  ${s.shop?`<div class="store-shop">${s.shop}</div>`:""}
 </article>`).join("");
 grid.querySelectorAll(".store-card").forEach(card=>{
  const open=()=>showStore(card.dataset.id);
  card.addEventListener("click",open);
  card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
 });
}
function showStore(id){
 const s=stores.find(x=>x.id===id);if(!s)return;
 document.getElementById("dialogCategory").textContent=s.category;
 document.getElementById("dialogName").textContent=s.name;
 document.getElementById("dialogDescription").textContent=s.description;
 document.getElementById("dialogImage").style.backgroundImage=`url("${s.image}")`;
 const meta=[s.shop,s.phone?`Telephone: ${s.phone}`:"",`Trading hours:\n${s.hours.join("\n")}`].filter(Boolean).join("\n\n");
 document.getElementById("dialogMeta").innerHTML=meta.split("\n").map(line=>line?`<div>${escapeHtml(line)}</div>`:"<br>").join("");
 document.getElementById("storeDialog").showModal();
}
function escapeHtml(str){return str.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
search.addEventListener("input",renderStores);
document.getElementById("dialogClose").addEventListener("click",()=>document.getElementById("storeDialog").close());
document.getElementById("storeDialog").addEventListener("click",e=>{if(e.target.id==="storeDialog")e.target.close();});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",nav.classList.contains("open"));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderFilters();renderStores();
