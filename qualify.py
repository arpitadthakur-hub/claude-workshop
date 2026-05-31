"""Lead qualification API deployed on Modal.

Deploy with:   modal deploy qualify.py
Serve locally:  modal serve qualify.py

Exposes two HTTP endpoints:
  POST /qualify  -> classify a lead from a JSON body
  GET  /health   -> simple liveness check
"""

import modal

# The Modal application. The name shows up in the Modal dashboard and CLI.
app = modal.App("lead-qualifier")

# A lightweight image with FastAPI available so the web endpoints can run.
image = modal.Image.debian_slim().pip_install("fastapi[standard]")


def qualify_lead(name: str, company: str, use_case: str, budget: float, message: str) -> dict:
    """Apply the qualification rules and return tier + reasoning.

    The checks are ordered most-specific first so the overlapping rules
    resolve deterministically:
      1. HOT      -> high budget with a real company and use case
      2. NOT A FIT -> no budget and no use case
      3. WARM     -> everything else (some budget or a stated use case)
    """
    use_case = (use_case or "").strip()
    company = (company or "").strip()

    if budget > 50000 and use_case and company:
        return {
            "tier": "HOT",
            "reason": (
                f"{company} has a budget of {budget:.0f} and a clear use case: "
                f"'{use_case}'."
            ),
            "recommended_action": "Propose a 30-minute call with a specific next step.",
        }

    if budget == 0 and not use_case:
        return {
            "tier": "NOT A FIT",
            "reason": "No budget and no stated use case were provided.",
            "recommended_action": "Send a kind, brief reply; do not pursue further.",
        }

    # WARM: some budget on the table, or a use case worth nurturing.
    return {
        "tier": "WARM",
        "reason": (
            f"Lead is exploring"
            + (f" with a budget of {budget:.0f}" if budget > 0 else " without a stated budget")
            + (f" around '{use_case}'." if use_case else ".")
        ),
        "recommended_action": "Share a free resource and keep the door open.",
    }


@app.function(image=image)
@modal.fastapi_endpoint(method="POST")
def qualify(data: dict) -> dict:
    """Classify an inbound lead.

    Expects a JSON body: {name, company, use_case, budget, message}
    Returns: {tier, reason, recommended_action}
    """
    # Pull fields out defensively so a missing key never 500s the endpoint.
    name = data.get("name", "")
    company = data.get("company", "")
    use_case = data.get("use_case", "")
    message = data.get("message", "")

    # Coerce budget to a number; treat anything unparseable as 0.
    try:
        budget = float(data.get("budget", 0) or 0)
    except (TypeError, ValueError):
        budget = 0.0

    return qualify_lead(name, company, use_case, budget, message)


@app.function(image=image)
@modal.fastapi_endpoint(method="GET")
def health() -> dict:
    """Liveness check."""
    return {"status": "ok", "service": "lead-qualifier"}
