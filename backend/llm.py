from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.llms import ollama
import os

INDEX_DIR = "../faiss_index"

docs = []
for f in os.listdir("data"):
    if f.endswith(".txt"):
        loader = TextLoader(f"data/{f}", encoding="utf-8")
        docs.extend(loader.load())
        
splitter = RecursiveCharacterTextSplitter(chunk_size = 500,chunk_overlap=50)
chunks=splitter.split_documents(docs)
##making the knowledge searchable with indexes
embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
db=FAISS.from_documents(chunks,embeddings)
db.save_local(INDEX_DIR)

