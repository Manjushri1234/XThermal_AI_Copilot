from fastapi import APIRouter
from pydantic import BaseModel

from services.llm import ask_gemini

router = APIRouter()


class ChatRequest(BaseModel):
    question: str


@router.post("/chat")
def chat(request: ChatRequest):

    answer = ask_gemini(request.question)

    return {
        "answer": answer
    }