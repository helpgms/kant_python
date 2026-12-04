// DOM (Document Object Mode)
const title = document.querySelector("#title");
const items = document.querySelectorAll(".item");

console.log(title.textContent);
console.log(items.length);

items.forEach((item) => console.log(item.textContent));

title.textContent = "제목 변경";
items[0].classList.add("active");
items[1].classList.toggle("active");

console.log(items[1].classList.contains("active"));

const box = document.querySelector("#box");
// box.textContent = "<b>굵게</b>";
box.innerHTML = "<b><u>굶게</u></b>";

// DOM Element 추가
const menu = document.querySelector(".menu");
const li = document.createElement("li");
li.className = "item";
li.textContent = "블로그";
menu.append(li);
// <li class="item">블로그</li> 위에 작업이 이 한줄임.
// 삭제 희망 시
items[2].remove();
