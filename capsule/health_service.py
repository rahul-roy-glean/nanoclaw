from fastapi import FastAPI

app = FastAPI(title="nanoclaw-capsule")


@app.get("/health")
def health() -> dict[str, bool]:
    return {"ok": True}
