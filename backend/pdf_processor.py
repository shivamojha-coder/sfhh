import io
import fitz  # PyMuPDF
from langchain_text_splitters import RecursiveCharacterTextSplitter
from typing import List, Dict, Any

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Extracts text from a PDF file using PyMuPDF (fitz).
    Returns a single string containing all extracted text.
    """
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    text_content = []
    
    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        text_content.append(page.get_text())
        
    return "\n".join(text_content)

def chunk_text(text: str, chunk_size: int = 1000, chunk_overlap: int = 200) -> List[str]:
    """
    Splits text into smaller, manageable chunks suitable for LLM embeddings.
    """
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        length_function=len,
        is_separator_regex=False,
    )
    
    chunks = text_splitter.split_text(text)
    return chunks

def process_pdf(file_bytes: bytes) -> List[Dict[str, Any]]:
    """
    Main processing pipeline for a single PDF.
    Extracts text, chunks it, and returns a list of dictionaries.
    """
    full_text = extract_text_from_pdf(file_bytes)
    chunks = chunk_text(full_text)
    
    # Return in a format ready for metadata attachment
    return [{"text": chunk, "chunk_index": i} for i, chunk in enumerate(chunks)]
