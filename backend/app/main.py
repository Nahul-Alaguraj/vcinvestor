from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.test_route import router as test_router
from app.routes.upload_route import router as upload_router
from app.routes.graph_route import router as graph_router

app = FastAPI()

# Add CORS middleware to allow cross-origin requests from frontend (standard Vite/development ports)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust as needed in production, but * is suitable for generic local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(test_router)
app.include_router(upload_router)
app.include_router(graph_router)

@app.get("/")
async def root():
    return {"message": "VC Agent Running"}