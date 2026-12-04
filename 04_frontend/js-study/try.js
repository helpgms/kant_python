// 예외 처리
// try catch finally
function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스트를 JSON 객체를 반환
  } catch (error) {
    console.log("읽기 실패", error.name);
    return null;
  } finally {
    console.log("JSON 파싱 작업 종료");
  }
}

console.log(parseUser('{"name" : "김칸트"}'));
console.log(parseUser('{name : "김민트"}')); // => SyntaxError가 남!

// 중간에 에러 발생 시키기 Error Rasie
// 출금 (잔액, 출금 요청)
console.clear();
function WithDraw(balance, amount) {
  // 잔액보다 출금요청금액이 큰 경우
  if (amount > balance) throw new Error(`잔액: ${balance}원`);
}

try {
  WithDraw(10000, 20000);
} catch (error) {
  console.log("실패", error.message);
}
console.clear();

// 배열 스프레드
const nums = [1, 2, 3];
const total = [...nums, 4, 5]; // [1,2,3,4,5]
console.log(total);

// 객체 스프레드
const settings = { theme: "dark", fontSize: 16 };
const globalSettings = { ...settings, fontFamily: "namum gothic" };
console.log(globalSettings);

// ?? vs ?
const user = { name: "김칸트", age: 23, level: 10 };

// ?
console.log(user.profile?.image); // 에러 대신에 undefined
console.log(user.getLevel?.()); // 없는 메서드도 안전하게 처리.

// ?? null 병합 연산자
// A ?? B; => A가 NULL이면 B, A가 Null이 아니면 A

console.log(user.level ?? 50); // 10
console.log(user.nickname ?? "익명사용자");

console.clear();
