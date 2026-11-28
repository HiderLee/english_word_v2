from fastapi import FastAPI
import uvicorn
from api import upload_data, get_data, delete_data, update_data

app = FastAPI()
app.include_router(upload_data.router)
app.include_router(get_data.router)
app.include_router(delete_data.router)
app.include_router(update_data.router)
@app.get("/")
async def root():
    return {"message": "Hello World"}


if __name__ == "__main__":
    uvicorn.run("main:app", reload=True)