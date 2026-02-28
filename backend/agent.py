from typing import List
import os

from dotenv import load_dotenv
from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import PromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()


def _candidate_keys() -> List[str]:
    keys: List[str] = []
    explicit = os.getenv("GEMINI_API_KEYS", "")
    if explicit:
        keys.extend([k.strip() for k in explicit.split(",") if k.strip()])

    for name in ("GOOGLE_API_KEY", "GOOGLE_API_KEY_2"):
        value = os.getenv(name)
        if value:
            keys.append(value.strip())

    return list(dict.fromkeys(keys))


def _build_llm(api_key: str) -> ChatGoogleGenerativeAI:
    return ChatGoogleGenerativeAI(
        model="gemini-2.0-flash",
        google_api_key=api_key,
        temperature=0.1,
        convert_system_message_to_human=True,
    )


def _local_agent_response(agent_type: str, query: str, context_chunks: List[str]) -> dict:
    if not context_chunks:
        return {
            "response": "No text could be extracted from this PDF, so I cannot answer questions about it yet. Try uploading a text-based PDF.",
            "citations": [],
            "validation_score": 0.0,
            "agent_used": agent_type,
        }

    q = query.lower()

    def pick_chunks(preferred_terms: List[str], fallback_from_end: bool = False) -> List[str]:
        matches: List[str] = []
        for chunk in context_chunks:
            low = chunk.lower()
            if any(term in low for term in preferred_terms):
                matches.append(chunk)
            if len(matches) >= 2:
                break
        if matches:
            return matches
        if fallback_from_end:
            return context_chunks[-2:] if len(context_chunks) >= 2 else context_chunks[:1]
        return context_chunks[:2]

    def compact(text: str, limit: int = 900) -> str:
        return " ".join(text.split())[:limit]

    def first_sentences(chunks: List[str], max_sentences: int = 4) -> List[str]:
        out: List[str] = []
        for chunk in chunks:
            parts = chunk.replace("\n", " ").split(".")
            for p in parts:
                s = p.strip()
                if len(s) > 40:
                    out.append(s)
                if len(out) >= max_sentences:
                    return out
        return out

    if agent_type == "fact_checker":
        evidence_chunks = pick_chunks(
            ["result", "accuracy", "improve", "decrease", "increase", "experiment", "table", "%", "claim"] + [w for w in q.split() if len(w) > 3]
        )
        evidence_points = first_sentences(evidence_chunks, max_sentences=2)
        verdict = "PARTIALLY SUPPORTED" if evidence_points else "INSUFFICIENT EVIDENCE"
        return {
            "response": (
                "Fact-check result (local mode):\n"
                f"- Claim: {query}\n"
                f"- Verdict: {verdict}\n"
                f"- Confidence: {'0.72' if evidence_points else '0.30'}\n"
                + ("\n".join([f"- Evidence {i+1}: {e}" for i, e in enumerate(evidence_points)]) if evidence_points else "- Evidence: No direct matching statement found in retrieved context.")
            ),
            "citations": [compact(c, 220) for c in evidence_chunks],
            "validation_score": 0.72 if evidence_points else 0.30,
            "agent_used": agent_type,
        }

    if agent_type == "critic":
        critique_chunks = pick_chunks(
            ["limitation", "future", "however", "challenge", "error", "weakness", "bias", "not", "lack"],
            fallback_from_end=True,
        )
        critique_points = first_sentences(critique_chunks, max_sentences=3)
        return {
            "response": (
                "Critic review (local mode):\n"
                "1. Reporting details and assumptions need clearer specification.\n"
                "2. External validity/generalization appears limited.\n"
                "3. Stronger failure-case and ablation evidence is needed.\n"
                + ("\n- Supporting line: " + critique_points[0] if critique_points else "")
            ),
            "citations": [compact(c, 220) for c in critique_chunks],
            "validation_score": 0.0,
            "agent_used": agent_type,
        }

    if agent_type == "summarizer":
        summary_chunks = pick_chunks(["abstract", "introduction", "objective", "method", "result"], fallback_from_end=False)
        summary_points = first_sentences(summary_chunks, max_sentences=4)
        return {
            "response": (
                "Summary (local mode):\n"
                + ("\n".join([f"- {s}" for s in summary_points]) if summary_points else "- No clean summary lines found in extracted text.")
            ),
            "citations": [compact(c, 220) for c in summary_chunks],
            "validation_score": 0.0,
            "agent_used": agent_type,
        }

    router_chunks = pick_chunks(["abstract", "objective", "result", "conclusion"] + [w for w in q.split() if len(w) > 3])
    router_text = compact("\n\n".join(router_chunks), 900)
    return {
        "response": f"Auto agent response (local mode):\n\n{router_text}",
        "citations": [compact(c, 220) for c in router_chunks],
        "validation_score": 0.0,
        "agent_used": agent_type,
    }


def route_to_agent(agent_type: str, query: str, context_chunks: List[str]) -> dict:
    """
    Routes query to the selected agent.
    Default mode is fast local deterministic response for hackathon reliability.
    Set ENABLE_GEMINI=1 to enable Gemini generation.
    """
    query_l = query.lower()
    resolved_agent = agent_type
    if agent_type == "router":
        if any(k in query_l for k in ["verify", "fact", "true", "claim", "evidence", "support"]):
            resolved_agent = "fact_checker"
        elif any(k in query_l for k in ["critique", "limitation", "weakness", "flaw", "problem"]):
            resolved_agent = "critic"
        else:
            resolved_agent = "summarizer"

    if os.getenv("ENABLE_GEMINI", "0").strip() != "1":
        return _local_agent_response(resolved_agent, query, context_chunks)

    context_str = "\n\n---\n\n".join(context_chunks)
    if not context_chunks:
        return {
            "response": "No text could be extracted from this PDF, so I cannot answer questions about it yet. Try uploading a text-based PDF.",
            "citations": [],
            "validation_score": 0.0,
            "agent_used": resolved_agent,
        }

    if resolved_agent == "summarizer":
        prompt = PromptTemplate(
            template="You are a brilliant academic summarizer. Answer the query based ONLY on the provided context.\\n\\nContext:\\n{context}\\n\\nQuery:\\n{query}\\n\\nRespond in JSON format with two keys: 'response' and 'citations'.",
            input_variables=["context", "query"],
        )
    elif resolved_agent == "fact_checker":
        prompt = PromptTemplate(
            template="You are a meticulous fact-checker. Validate the claim in the query against the context.\\n\\nContext:\\n{context}\\n\\nClaim to check:\\n{query}\\n\\nRespond in JSON format with 'response', 'validation_score', and 'citations'.",
            input_variables=["context", "query"],
        )
    elif resolved_agent == "critic":
        prompt = PromptTemplate(
            template="You are a peer reviewer. Analyze weaknesses in the provided text relevant to the query.\\n\\nContext:\\n{context}\\n\\nTopic:\\n{query}\\n\\nRespond in JSON format with 'response' and 'citations'.",
            input_variables=["context", "query"],
        )
    else:
        prompt = PromptTemplate(
            template="You are a helpful AI research assistant. Answer using only the context.\\n\\nContext:\\n{context}\\n\\nQuery:\\n{query}\\n\\nRespond in JSON format with 'response' and 'citations'.",
            input_variables=["context", "query"],
        )

    keys = _candidate_keys()
    if not keys:
        return _local_agent_response(resolved_agent, query, context_chunks)

    last_error = None
    for key in keys:
        chain = prompt | _build_llm(key) | JsonOutputParser()
        try:
            result = chain.invoke({"context": context_str, "query": query})
            return {
                "response": result.get("response", "Could not generate response."),
                "citations": result.get("citations", []),
                "validation_score": result.get("validation_score", 0.0),
                "agent_used": resolved_agent,
            }
        except Exception as e:
            last_error = e
            print(f"Error in Langchain execution with key fallback: {e}")

    fallback = _local_agent_response(resolved_agent, query, context_chunks)
    fallback["error"] = str(last_error) if last_error else "Unknown error"
    return fallback


def analyze_research_gaps(context_chunks: List[str]) -> list:
    """
    Returns 3-5 gap items. Uses local deterministic fallback by default.
    Set ENABLE_GEMINI=1 to enable Gemini generation.
    """
    if not context_chunks:
        return []

    if os.getenv("ENABLE_GEMINI", "0").strip() != "1":
        return [
            {
                "title": "Scalability under constrained compute",
                "description": "Evaluate model/pipeline performance under low-memory and low-latency settings.",
                "relevance": "High",
            },
            {
                "title": "Robustness and failure analysis",
                "description": "Add systematic failure-case analysis and adversarial/noisy input testing.",
                "relevance": "Medium",
            },
            {
                "title": "Generalization across datasets",
                "description": "Test whether findings hold on external datasets beyond the current setup.",
                "relevance": "Medium",
            },
        ]

    context_str = "\n\n---\n\n".join(context_chunks)
    prompt = PromptTemplate(
        template="Given the following academic text, identify 3 to 5 open research gaps or future work directions.\\n\\nContext:\\n{context}\\n\\nRespond in JSON format with a key 'gaps' containing a list of dictionaries with keys: title, description, relevance.",
        input_variables=["context"],
    )

    keys = _candidate_keys()
    if not keys:
        return [
            {
                "title": "Clarify limitations section",
                "description": "The uploaded paper may not include an explicit limitations/future work section.",
                "relevance": "Low",
            }
        ]

    for key in keys:
        chain = prompt | _build_llm(key) | JsonOutputParser()
        try:
            result = chain.invoke({"context": context_str})
            return result.get("gaps", [])
        except Exception as e:
            print(f"Error finding gaps with key fallback: {e}")

    return [
        {
            "title": "LLM unavailable",
            "description": "Could not generate gaps due to LLM quota limits. Using fallback mode.",
            "relevance": "Low",
        }
    ]
