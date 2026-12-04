// console.log("1시작");

// // Web API 비동기 방식으로 진행.
// setTimeout(() => console.log("3타이머 (1000ms)"), 1000);

// console.log("2종료");

// // // promise : 비동기로 실행된 작업이 끝난 후에 그 결과를 돌려주는 역할
// const success = new Promise((resolve, reject) => {
//   // 비도익 로직처리(시간이 많이 소모되는 작업, 서버에 1년치 데이터 요청)
//   //   setTimeout(() => resolve("작업완료"), 1000);
//   setTimeout(() => reject("작업실패"), 1000);
// });

// console.log("Promise 생성 :", success); // pending  대기중......

// than 콜백
// success
//   .then((result) => {
//     console.log("작업완료 후 처리:", result);
//     console.log("Promise의 상태:", success); // fulfilled 작업완료
//   })
//   // catch 콜백
//   .catch((error) => {
//     console.log("작업실패 후 처리:", error);
//     console.log("Promise 상태: ", success); // reject
//   })
//   .finally(() => console.log("비동기 처리 완료"));

// async / await

// async 함수
// async function getScore() {}

// async function main() {
//   // promise가 완료될 때까지 이함수의 실행을 기다린다.
//   const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//   // HTTP 상태 코드 출력
//   console.log(response.status);
//   const user = await response.json();
//   console.log(user.name);
// }

// // 비동기 호출
// main();

// const result = getScore();
// console.log(result);

// ============= 복습 실습 (나 혼자) =============

console.clear();
const human = {
  name: "칸트",
  age: 11,
  getMemberInfo: function () {
    return `이름:${this.name} / 나이 ${this.age}세`;
  },
};
// const value = {};
// console.log(human, value);

// human.name = "칸칸트";
// human.age = 12;
// console.log(human);
const a = human;
console.log(a.name);
a.name = "배신자";
console.log(human.name);

const t = Array(3); // -> 길이 3인 배열 동적 생성
console.log(t.length);

const age = ["1", "2", "3"];
console.log(age[1]);
