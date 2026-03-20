const products=[
{name:"Fast Charger",price:499,image:"images/charger.jpg"},
{name:"Headphones",price:999,image:"images/headphones.jpg"},
{name:"Power Bank",price:1299,image:"images/powerbank.jpg"},
{name:"Phone Cover",price:299,image:"images/cover.jpg"}];
function displayProducts(list=products){ let out=""; list.forEach(p=>{ out+=`<div class="card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick='viewProduct(${JSON.stringify(p)})'>View</button></div>`; });
document.getElementById("products").innerHTML=out; updateCount();}
function viewProduct(p){ localStorage.setItem("product",JSON.stringify(p)); window.location="product.html"; }
function searchProduct(){ let v=document.getElementById("search").value.toLowerCase(); displayProducts(products.filter(p=>p.name.toLowerCase().includes(v))); }
function updateCount(){ let c=JSON.parse(localStorage.getItem("cart"))||[]; document.getElementById("count").innerText=c.length; }
displayProducts();