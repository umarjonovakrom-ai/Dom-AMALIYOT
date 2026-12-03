


// console.log(document)
// console.log(document.head)
// console.log(document.body)

// DOM - Document Object Model
// BOM - Brauzer Object MOdel

// console.log(window)

// console.log(document.getElementById("title").textContent)

// let title = document.getElementById("title")
// console.log(document)

// title.textContent = "salom";

// title.style.backgroundColor = "blue";

// let pol = prompt("Xush keliubsiz textni o'zgartirsangiz boladi")



// title.textContent = pol;





// let p = prompt("shu so'zni orqa fonirangi ozgarsin")
// let lp = prompt("mashi prommtga fontsize bermoxchi misiz")

// title.style.backgroundColor = p;

// title.style.fontSize = lp;

// let btn = document.createElement("button")
// btn.textContent = "click"


// document.body.appendChild(btn);

// title.appendChild(btn)
// title.prepend(btn);
// title.className = "text"

let button = prompt("Qanday HTML element yaratmoqchisiz?");
let bu = document.createElement(button);

let text = prompt("Ichiga qanday text yozmoqchisiz?");
bu.textContent = text;

let fon = prompt("Orqa foni qanday rangda bo'lsin?");
bu.style.backgroundColor = fon;

let rang = prompt("Text rangi qanday bo'lsin?");
bu.style.color = rang;

let col = prompt("textni rangi qanday rangda bolsin")
bu.style.color = col;

document.body.appendChild(bu);





