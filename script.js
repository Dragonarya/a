let count=0;
function addCart(){count++;document.getElementById('cartCount').innerText=count;}
function searchProducts(){
let input=document.getElementById('searchInput').value.toLowerCase();
let cards=document.querySelectorAll('.card');
cards.forEach(card=>{
let title=card.querySelector('h3').innerText.toLowerCase();
card.style.display=title.includes(input)?'block':'none';
});
}