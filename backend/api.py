from fastapi import APIRouter
from pydantic import BaseModel
from query import ask

router = APIRouter()

class ChatRequest(BaseModel):
    message : str
    
@router.post("/chat")
def chat(request: ChatRequest):
    reply = ask(request.message)
    return {"response": reply}