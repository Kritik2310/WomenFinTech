import os
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.llms import Ollama
from langchain_core.prompts import ChatPromptTemplate

# Project root
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

FAISS_PATH = os.path.join(BASE_DIR, "faiss_index")

embeddings = HuggingFaceEmbeddings(
    model_name="all-MiniLM-L6-v2"
)

db = FAISS.load_local(
    FAISS_PATH,
    embeddings,
    allow_dangerous_deserialization=True
)

retriever = db.as_retriever(search_kwargs={"k": 3})

prompt = ChatPromptTemplate.from_template(
    """
    You are a finance education assistant for women.

    FORMAT RULES:
    - Use short paragraphs
    - Use bullet points with hyphens
    - Use **bold** for subtitles
    - Put each point on a new line
    - Keep language simple and supportive
    - Use minimal emojis where appropriate
    - Use friendly tone in understandable manner
    CONTEXT:
    {context}

    QUESTION:
    {question}

    ANSWER (formatted):
    """
)

llm = Ollama(model="mistral")

def ask(question: str) -> str:
    docs = retriever.invoke(question)
    context = "\n\n".join(d.page_content for d in docs)
    return llm.invoke(
        prompt.format(context=context, question=question)
    )
