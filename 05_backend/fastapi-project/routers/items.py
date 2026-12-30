from fastapi import APIRouter, HTTPException
from models.item import Item, ItemColor, prod_items

router = APIRouter(prefix="/items", tags=["상품"])

# ========================================
# 경로 데코레이터(매개변수)
# http://127.0.0.1:8000/items/123
#  쿼리 매개변수 q : query
# http://127.0.0.1:8000/items/123?q=abc
# ========================================
@router.get("/{item_id}", summary="개별 상품 조회")
def read_item(item_id : int) -> Item:
    if item_id not in prod_items:
        raise HTTPException(status_code=404)

    return prod_items[item_id]

# 상품ID, 가격, 수량를 입력받아서 합계금액을 반환 라우터
@router.get("/order/{item_id}")
def sum_price(item_id : int, price:int = 1000, qty:int = 1):
    return{"item_id":item_id, "total_price" : price * qty}

