const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false }
]
members.push({ name: "정우주", ageText: "abc", day: "월", isMember: false, hasCoupon: false });
members.unshift({ name: "한바다", ageText: "8", day: "일", isMember: true, hasCoupon: false });

getBaseFee(17)

function getBaseFee(age) {
    let basefee
    if (age < 20) {
        basefee = 40000
    } else if (20 <= age && age < 65) {
        basefee = 60000
    } else {
        basefee = 30000
    }
    return basefee;
};

function getWeekendFee(day, basefee) {
    let weekFee
    switch (day) {
        case "토":
        case "일":
            day = "주말";
            break;
        default:
            day = "평일";
            break;
    }
    if (day === "주말") {
        weekFee = basefee + 5000
    } else {
        weekFee = basefee
    }
    return weekFee;
};

function applyDiscount(fee, isMember, hasCoupon = false) {
    if (isMember) {
        fee = Math.round(fee * 0.9)
    } else {
        return fee;
    }
    if (hasCoupon) {
        fee = fee - 5000
    }
    return fee;
}

function calcFee(ageText, day, isMember, hasCoupon) {
    const age = Number(ageText);

    if (Number.isNaN(age)) {
        return null;
    }
    const basefee = getBaseFee(age);
    const weekFee = getWeekendFee(day, basefee)
    const finalFee = applyDiscount(weekFee, isMember, hasCoupon)

    return finalFee;
}
console.log("=== 수강생 명단 ===");
console.log(`수강생 ${members.length} / 첫 번째 : ${members[0].name} / 마지막 : ${members[members.length - 1].name}`);

const names = [];
const fees = [];

function forEachMember(members, callback) {
    for (const member of members) {
        callback(member);
    }
}

forEachMember(members, (m) => {
    names.push(m.name);

    const finalFee = calcFee(
        m.ageText,
        m.day,
        m.isMember,
        m.hasCoupon
    );

    if (finalFee === null) {
        console.log(`${m.name} : 나이를 확인해주세요.`);
        return;
    }

    fees.push(finalFee);

    console.log(`${m.name} : ${finalFee}원`);
});
let total = 0;

for (const fee of fees) {
    total += fee;
}

const avg = Math.round(total / fees.length);

console.log(`계산 완료 5명 / 합계: ${total.toLocaleString("ko-KR")}원 / 평균: ${avg.toLocaleString("ko-KR")}원`);
console.log(`박건강 존재 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`);
console.log(members.slice(1, 5));
