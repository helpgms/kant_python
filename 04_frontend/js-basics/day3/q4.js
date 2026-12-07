// 1. 주문 데이터 변환
function parseOrder(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    console.log("주문 읽기 실패:", error.name);
    return null;
  } finally {
    console.log("주문 데이터 확인 끝");
  }
}

// 2. 주문 데이터 저장
const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

const order1 = parseOrder(text1);
const order2 = parseOrder(text2);

// 3. 옵셔널 체이닝과 널 병합
console.log(order1?.customer?.name ?? "비회원");
console.log(order1?.customer?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

// 4. 포인트 결제 함수
function usePoint(point, price) {
  if (price > point) {
    throw new Error("포인트가 부족합니다.");
  }

  return point - price;
}

// 5. 포인트 결제 및 예외 처리
try {
  console.log(`남은 포인트: ${usePoint(10000, 4500)}P`);
  console.log(`남은 포인트: ${usePoint(5500, 9000)}P`);
} catch (error) {
  console.log("결제 실패:", error.message);
}
