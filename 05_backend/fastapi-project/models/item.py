"""
pydantic
- 데이터 구조화 (클래스)
- 데이터 타입 유효성 검증
- JSON 자동 변환
"""
#  HTTPException HTTP  오류 응답 발생시키는 FastAPI 클래스
from fastapi import FastAPI, HTTPException
# Pydantic의 데이터 검증 기능을 제공하는 기본 클래스
from pydantic import BaseModel, Field
# 열거형(Enumerator) Enum 파이썬 표준 라이브러리
from enum import Enum

# itemColor : ItemColor = black -> Error
# red/green/blue
class ItemColor(str, Enum):
    Red = "red"
    Green = "green"
    Blue = "blue"

class Item(BaseModel): 
    id : int
    name : str = Field(description="상품명")
    color : ItemColor | None = Field(default=None, description="상품 색상")

# 리스트 = [값1, 값2, 값3, ...]
initial_items = [
    Item(id=1, name="Item A", color=ItemColor.red),
    Item(id=2, name="Item B", color=ItemColor.green),
    Item(id=3, name="Item c", color=ItemColor.blue),
]

# 딕셔너리 dict[key, value]
# {키: 값 for 변수 in 리스트} 딕셔너리 컴프리핸션
prod_items : dict[int, Item] = {item.id : item for item in initial_items}