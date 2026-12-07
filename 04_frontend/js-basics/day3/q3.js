// 1. 주문 목록 선언
let orders = [];

// 2. 폼 요소 가져오기
const form = document.querySelector("#order-form");
const orderMsg = document.querySelector("#order-msg");
const orderList = document.querySelector("#order-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // 3. 입력값을 객체로 변환
  const data = Object.fromEntries(new FormData(form));

  // 4. 객체 스프레드로 주문번호 추가
  const order = {
    ...data,
    no: orders.length + 1,
  };

  // 5. 배열 스프레드로 주문 추가
  orders = [...orders, order];

  // 6. 주문 완료 메시지
  orderMsg.textContent = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;

  // 7. 주문 목록 추가
  const li = document.createElement("li");
  li.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;

  orderList.appendChild(li);

  // 8. 콘솔 출력
  console.log(orders.length, typeof order.qty);

  // 9. 입력값 초기화
  form.reset();
});
