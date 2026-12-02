// console.log("Hello, World");
// html 프리뷰한 상태에서 관리자 모드를 키고 console로 넘어가서 코드쳐도 결과는 나온다 간단한 명령어 확인 시에 사용
// Node.js 쓰는 이유는 디버깅할때 편해서
// console.log(1 + 20);
// console.log([1, 2, 3]);
// console.table([
//   { 과목: "HTML", 점수: 90 },
//   { 과목: "python", 점수: 80 },
//   { 과목: "DB", 점수: 95 },
// ]);

/**  여러줄
 * 주석이 이 형태*/

// var 키워드 사용 안함

const name = "칸드"; // 상수
let score = 80; // 변수
score += 15;

// console.log(score);

// 자료형
let age = 30;
console.log(typeof 20);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof age);
console.log(typeof null); // nulld은 원시값, 초기 버그
console.log(typeof 10n); // bigint
console.log(typeof [1, 2, 3]); // odject
console.log(typeof { a: 1 }); // odject

console.clear();
let course = "수영 기초";
const week = 3;
console.log("강좌 : " + course);
console.log(`강좌 : ${course}, 기간 : ${week}주`);
course = "Tennis Basic";
console.log(
  course.length,
  course.toUpperCase(),
  course.toLowerCase(),
  course.includes("Basic"),
);

console.clear();
console.log("3" + 4);
console.log(Number("3") * 4); // 타입캐스팅
// NaN => Not a Number 숫자가 아니다.

// 연산자
console.clear();
console.log(1 == "1"); // "1" 숫자로 형을 변환한 후에 비교연산 : true
console.log(1 === "1"); // 자료형까지 비교 (이 연산자만 사용한다)
// false => 0
console.log(0 == false); // true

// 나머지 연산(Moduler) %
console.log(10 % 3);

// 거듭제곱
console.log(2 ** 10);

// 0 나누기
console.log(10 / 0);

// 조건문
console.clear();
const score2 = 87;

let grade;

if (score2 >= 90) {
  grade = "A";
} else if (score2 >= 80) {
  grade = "B";
} else {
  grade = "C";
}

console.log(`${score2}점은 ${grade}등급`); // () 점은 ()등급

// switch
console.clear();
const day = "수";

switch (day) {
  case "토":
  case "일":
    console.log("주말");
    break;
  default:
    console.log("평일");
}

// 삼항 연산자
console.clear();
const age2 = 21;

const label = age2 >= 20 ? "성인" : "미성년자";
console.log(label);

// 논리 연산자
console.clear();
const isMember = true,
  hasCoupon = false;

console.log(isMember && hasCoupon); // AND false
console.log(isMember || hasCoupon); // OR true
console.log(!isMember); // NOT false

// 반복문
console.clear();
/** 
for (초기 시작값: 종료 조건; 증감){
   // 반복 로직
}
*/
let a = 1;
console.log(a++);
console.log(a);

let b = 1;
console.log(++b);
console.log(--b);
for (let i = 0; i < 5; i++) {
  console.log(`${i + 1}번째 반복`);
}

// while (조건) <= 조건이 true인 동안 계속 반복
console.clear();

let amount = 1000;
let months = 0;

while (amount < 10000) {
  amount = amount * 1.1;
  // months++;

  if (++months === 12) break;
}

console.log(`${months}개월 뒤에 ${Math.round(amount)}원이 됩니다.`);

// 배열에서 값을 하나씩
console.clear();
const fruits = ["사과", "바나나", "귤"];
for (const fruit of fruits) {
  console.log(fruit);
}

const score3 = [72, 95, 88, 64, 91];
let sum = 0;
let max = score3[0]; // 72

for (const s of score3) {
  sum += s;
  if (max < s) {
    max = s;
  }
}

// 평균(), 최고()
console.log(`평균은 ${sum / score3.length}, 최고는 ${max}`);

console.clear();

for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue; // 짝수는 건너뛴다.
  if (i > 7) break;

  console.log(i);
}

// 구구단 1~9단
console.clear();

for (let i = 2; i < 10; i++) {
  console.log(`${i}단`);
  for (let o = 1; o < 10; o++) {
    console.log(`${i} x ${o} = ${i * o}`);
  }
}
