const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;
console.log(`회원: ${name} / 나이: ${ageText} / 강좌: ${course} (${day}요일)`);
age = Number(ageText);
console.log(typeof age, typeof ageText);

let ageGroup;
let baseFee;

if (age < 20) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (20 <= age && age < 65) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}`);

let dayname;

switch (day) {
  case "토":
  case "일":
    baseFee += 5000;
    dayname = "주말";
    break;
  default:
    dayname = "평일";
}

fee = baseFee;
const member = isMember ? "회원" : "비회원";

if (member) {
  fee = Math.round(fee * 0.9);
}
if (hasCoupon) {
  fee -= 5000;
}

console.log(`${course} ${dayname}반, ${member} -> 월 수강료 ${fee}`);

for (let i = 1; i < 7; i++) {
  console.log(`${i}개월: ${fee * i}원`);
}

let total = 0;
let months = 0;
while (total < 300000) {
  months += 1;
  total += fee;
}
console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);
