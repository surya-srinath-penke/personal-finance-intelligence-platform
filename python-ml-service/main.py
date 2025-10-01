from fastapi import FastAPI

app = FastAPI(title="PFIP ML Service")

@app.get("/health")
def health():
    return {"status": "ok"}
