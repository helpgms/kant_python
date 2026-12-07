const PRICE = 4500;
let qty = 0;

const qtyEl = document.querySelector("#qty");
const totalEl = document.querySelector("#total");
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
const req = document.querySelector("#req");
const reqLen = document.querySelector("#req-len");

// 수량 및 합계 표시
function render() {
  qtyEl.textContent = qty;
  totalEl.textContent = `${(PRICE * qty).toLocaleString("ko-KR")}원`;
}

// + 버튼
plus.addEventListener("click", (event) => {
  qty += 1;
  render();
  console.log(event.target.id, qty);
});

// - 버튼
minus.addEventListener("click", (event) => {
  if (qty === 0) {
    return;
  }

  qty -= 1;
  render();
  console.log(event.target.id, qty);
});

// 요청사항 글자 수 확인
req.addEventListener("input", (event) => {
  const length = event.target.value.length;

  reqLen.textContent = `${length}/30`;
  reqLen.classList.toggle("warn", length >= 25);
});

// 초기 화면 표시
render();
