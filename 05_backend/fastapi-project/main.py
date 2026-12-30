# fastapi 패키지에서 FastAPI 클래스를 가져온다.
from fastapi import FastAPI
from routers.items import router as items_router # Alias

app = FastAPI(title="상품 API")

# GET, POST, PUT, PATCH, DELETE 
# GET 메서드 사용법
# @ -> 데코레이터 문법
# URL 경로 / -> 서버의 root 경로
@app.get("/")
def root():
    return {"message" : "안녕"}

# http://127.0.0.1:8000/ping
@app.get("/ping")
def check_server():
    return{"status" : "pong"}

# 상품에 관련된 라우터를 FastAPT 등록
app.include_router(items_router)