from fastapi import FastAPI
import uvicorn
from api import upload_data

app = FastAPI()
app.include_router(upload_data.router)

@app.get("/")
async def root():
    return {"message": "Hello World"}


if __name__ == "__main__":
    uvicorn.run("main:app", reload=True)