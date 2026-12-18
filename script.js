const mods = [
{
name:"Create",
desc:"자동화와 기계",
category:"tech",
color:"#f97316"
},
{
name:"Mekanism",
desc:"산업과 발전",
category:"tech",
color:"#8b5cf6"
},
{
name:"Botania",
desc:"꽃 마법",
category:"magic",
color:"#ec4899"
},
{
name:"Twilight Forest",
desc:"신규 차원",
category:"adventure",
color:"#14b8a6"
},
{
name:"Farmer's Delight",
desc:"요리 확장",
category:"food",
color:"#f59e0b"
}
];

const modGrid = document.getElementById("modGrid");

function renderMods(list){

modGrid.innerHTML = "";

list.forEach(mod=>{

modGrid.innerHTML += `

<div class="card"
style="
background:
linear-gradient(
135deg,
${mod.color},
#111827
);
">

<div class="image-placeholder">
⛏️
</div>
<h2>${mod.name}</h2>

<div class="mod-tags">

<span class="tag">Forge</span>
<span class="tag">1.20.1</span>

</div>
<p>${mod.desc}</p>

<div class="buttons">

<button class="info"
onclick="showInfo('${mod.name}')">
설명
</button>

<button class="download"
onclick="downloadMod('${mod.name}')">
다운로드
</button>

</div>

</div>

`;

});

}

function showInfo(name){

const mod =
mods.find(
m => m.name === name
);

document
.getElementById(
"modalTitle"
).innerText =
mod.name;

document
.getElementById(
"modalDesc"
).innerText =
mod.desc;

document
.getElementById(
"modalCategory"
).innerText =
"카테고리: " +
mod.category;

document
.getElementById(
"modalImage"
).src =
images[name];

document
.getElementById(
"modModal"
).style.display =
"flex";

}

function downloadMod(name){

const links = {

Create:
"https://www.curseforge.com/minecraft/mc-mods/create",

Mekanism:
"https://www.curseforge.com/minecraft/mc-mods/mekanism",

Botania:
"https://www.curseforge.com/minecraft/mc-mods/botania",

"Twilight Forest":
"https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest",

"Farmer's Delight":
"https://www.curseforge.com/minecraft/mc-mods/farmers-delight"

};

if(links[name]){

window.open(
links[name],
"_blank"
);

}else{

alert(
"다운로드 링크 없음"
);

}

}

function searchMods(){

const text =
document.getElementById(
"searchInput"
).value.toLowerCase();

const filtered =
mods.filter(mod=>
mod.name
.toLowerCase()
.includes(text)
);

renderMods(filtered);

}

function filterMods(category){

if(category==="all"){
renderMods(mods);
return;
}

const filtered =
mods.filter(mod=>
mod.category===category
);

renderMods(filtered);

}

function addMod(){

const name =
document.getElementById(
"newName"
).value;

const desc =
document.getElementById(
"newDesc"
).value;

if(!name||!desc){
alert("입력하세요");
return;
}

mods.push({
name:name,
desc:desc,
category:"custom",
color:"#22c55e"
});

renderMods(mods);

}

renderMods(mods);

document
.getElementById(
"modCount"
)
.innerText =
mods.length;

function closeModal(){

document
.getElementById(
"modModal"
).style.display =
"none";

}

const images = {

"Create":
"images/create.jpg",

"Mekanism":
"images/mekanism.jpg",

"Botania":
"images/botania.jpg",

"Twilight Forest":
"images/twilightforest.jpg",

"Farmer's Delight":
"images/farmersdelight.jpg"

};