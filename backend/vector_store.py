import os
import chromadb
import hashlib
from typing import List, Dict

# ChromaDB local persistent storage
CHROMA_DIR = os.path.join(os.path.dirname(__file__), "chroma_db")
COLLECTION_NAME = "research_papers"

# Lazy-init
_client = None
_embedding_model = None
_embedding_dim = 256

def _get_client():
    global _client
    if _client is None:
        _client = chromadb.PersistentClient(path=CHROMA_DIR)
    return _client

def _get_embedding_model():
    global _embedding_model
    if _embedding_model is None:
        use_st = os.getenv("USE_SENTENCE_TRANSFORMERS", "0").strip() == "1"
        if not use_st:
            _embedding_model = "hash"
        else:
            try:
                from sentence_transformers import SentenceTransformer
                _embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
            except Exception:
                _embedding_model = "hash"
    return _embedding_model

def _hash_embedding(text: str, dim: int = 256) -> List[float]:
    vec = [0.0] * dim
    for token in text.lower().split():
        h = hashlib.md5(token.encode("utf-8")).hexdigest()
        idx = int(h[:8], 16) % dim
        vec[idx] += 1.0
    # L2 normalize
    norm = sum(v * v for v in vec) ** 0.5
    if norm > 0:
        vec = [v / norm for v in vec]
    return vec

def get_or_create_collection():
    """Get or create the ChromaDB collection."""
    client = _get_client()
    collection = client.get_or_create_collection(
        name=COLLECTION_NAME,
        metadata={"hnsw:space": "cosine"}
    )
    return collection

def insert_chunks(paper_id: str, chunks_with_metadata: List[Dict[str, str]]):
    """
    Embeds and stores document chunks in ChromaDB.
    Uses local sentence-transformers embeddings.
    """
    collection = get_or_create_collection()
    
    texts = []
    ids = []
    metadatas = []
    
    for chunk_dict in chunks_with_metadata:
        text = chunk_dict["text"]
        chunk_idx = chunk_dict["chunk_index"]
        
        vector_id = f"{paper_id}_{chunk_idx}"
        
        texts.append(text)
        ids.append(vector_id)
        metadatas.append({
            "paper_id": paper_id,
            "chunk_index": chunk_idx,
            "text": text
        })
    
    if not texts:
        return 0
    
    try:
        model = _get_embedding_model()
        if model == "hash":
            embeddings = [_hash_embedding(t, _embedding_dim) for t in texts]
        else:
            embeddings = model.encode(texts, normalize_embeddings=True).tolist()
        collection.upsert(
            ids=ids,
            embeddings=embeddings,
            documents=texts,
            metadatas=metadatas
        )
        print(f"Successfully stored {len(texts)} chunks for paper {paper_id}")
        return len(texts)
    except Exception as e:
        print(f"Error storing embeddings locally: {e}")
        return 0

def retrieve_similar_chunks(query: str, paper_id: str, top_k: int = 5):
    """
    Retrieve the most relevant textual chunks for a specific paper using vector search.
    Uses ChromaDB + local sentence-transformers embeddings.
    """
    collection = get_or_create_collection()
    try:
        model = _get_embedding_model()
        if model == "hash":
            query_embedding = _hash_embedding(query, _embedding_dim)
        else:
            query_embedding = model.encode([query], normalize_embeddings=True)[0].tolist()
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k,
            where={"paper_id": paper_id}
        )
        if results and results["documents"]:
            return results["documents"][0]
        return []
    except Exception as e:
        print(f"Error retrieving chunks locally: {e}")
        return []
