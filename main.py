from fastapi import FastAPI

app = FastAPI()   # 👈 THIS LINE MUST EXIST

@app.get("/")
def read_root():
    return {"message": "Hello World"}
