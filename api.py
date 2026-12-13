import json
from fastapi import FastAPI, HTTPException

app = FastAPI()

def load_tenants():
    with open("tenants.json") as f:
        return json.load(f)

@app.get("/tenants")
def get_tenants(building: int | None = None):
    tenants = load_tenants()
    if building is not None:
        tenants = [t for t in tenants if t["building"] == building]
    return tenants

@app.get("/tenants/{index}")
def get_tenant(index: int):
    tenants = load_tenants()
    if index < 0 or index >= len(tenants):
        raise HTTPException(status_code=404, detail="Tenant not found")
    return tenants[index]