let cart=[];

function render(list){
grid.innerHTML="";
list.forEach(g=>{
grid.innerHTML+=`
<div class="card" onclick="add('${g.name}',${g.price})">
<img src="${g.cover}" onerror="this.src='covers/default/default.jpg'">
<h4>${g.name}</h4>
<b>${g.price} DH</b>
</div>`;
});
}
render(DATA);

function searchGame(){
let q=search.value.toLowerCase();
render(DATA.filter(g=>g.name.toLowerCase().includes(q)));
}

function add(name,price){
cart.push({name,price});
update();
}

function update(){
cartDiv.innerHTML="";
let t=0;
cart.forEach(i=>{t+=i.price;cartDiv.innerHTML+=`${i.name} - ${i.price} DH<br>`});
total.innerText=t;
count.innerText=cart.length;
}

function confirmOrder(){
if(cart.length<3){alert("Minimum 3 articles");return;}
let d=new Date();
ticket.innerHTML=`<h2>AMINE GAMES</h2>${d.toLocaleString()}<hr>`+cart.map(i=>i.name+" - "+i.price+" DH").join("<br>");
window.print();
cart=[];update();
}

const grid=document.getElementById("grid");
const cartDiv=document.getElementById("cart");
const total=document.getElementById("total");
const count=document.getElementById("count");
