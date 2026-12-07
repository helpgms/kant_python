// 1. 비동기 실행 순서 확인
//
// console.log("주문 접수");

// setTimeout(() => {
//     console.log("커피 완성");
// }, 1000);

// console.log("다음 손님 받기");
//

// 2. 커피를 만드는 비동기 함수
function makeCoffee(menu, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu === "") {
        // 주문 실패
        reject(new Error("메뉴를 선택해 주세요"));
      } else {
        // 주문 성공
        resolve(`${menu} 완성`);
      }
    }, ms);
  });
}

// 3. async / await 사용
async function main() {
  console.log("커피 주문 시작");

  try {
    const coffee1 = await makeCoffee("아메리카노", 1000);
    console.log(coffee1);

    const coffee2 = await makeCoffee("카페라떼", 1500);
    console.log(coffee2);

    const coffee3 = await makeCoffee("", 500);
    console.log(coffee3);
  } catch (error) {
    console.log("주문 실패:", error.message);
  }
}

main();
