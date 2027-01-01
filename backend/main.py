import os
import smtplib
import time
from collections import defaultdict
from email.message import EmailMessage
from pathlib import Path
from typing import Dict, List

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

load_dotenv(Path(__file__).resolve().parent / ".env")

app = FastAPI(title="Kartikey Sharma Portfolio Contact API", version="1.0.0")

allowed_origins_raw = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)
allowed_origins = [origin.strip() for origin in allowed_origins_raw.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["POST", "GET", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

RATE_LIMIT_WINDOW_SECONDS = 600
RATE_LIMIT_MAX_REQUESTS = 5
_ip_request_log: Dict[str, List[float]] = defaultdict(list)


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=160)
    message: str = Field(..., min_length=10, max_length=4000)
    website: str = Field(default="", max_length=200)


def _check_rate_limit(client_ip: str) -> None:
    now = time.time()
    recent = [
        ts for ts in _ip_request_log[client_ip] if now - ts < RATE_LIMIT_WINDOW_SECONDS
    ]
    if len(recent) >= RATE_LIMIT_MAX_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail="Too many contact requests. Please wait a few minutes before trying again.",
        )
    recent.append(now)
    _ip_request_log[client_ip] = recent


@app.get("/")
def root():
    return {"service": "Kartikey Sharma Portfolio Contact API", "status": "ok"}


@app.get("/health")
def health_check():
    smtp_configured = all(
        os.getenv(var)
        for var in ("SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "CONTACT_RECIPIENT_EMAIL")
    )
    return {"status": "ok", "email_configured": smtp_configured}


@app.post("/api/contact")
def send_contact_message(payload: ContactRequest, request: Request):
    # Reject bot submissions caught by honeypot field
    if payload.website.strip():
        raise HTTPException(status_code=400, detail="Invalid submission.")

    forwarded_for = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
    client_ip = forwarded_for or (request.client.host if request.client else "unknown")
    _check_rate_limit(client_ip)

    smtp_host = os.getenv("SMTP_HOST", "").strip()
    smtp_port = int(os.getenv("SMTP_PORT", "587").strip())
    smtp_user = os.getenv("SMTP_USER", "").strip()
    smtp_password = os.getenv("SMTP_PASSWORD", "").strip()
    recipient = os.getenv("CONTACT_RECIPIENT_EMAIL", "").strip()

    if not all([smtp_host, smtp_user, smtp_password, recipient]):
        raise HTTPException(
            status_code=503,
            detail="Email delivery is not configured on the server yet.",
        )

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {payload.subject.strip()}"
    msg["From"] = smtp_user
    msg["To"] = recipient
    msg["Reply-To"] = payload.email
    msg.set_content(
        f"Name: {payload.name.strip()}\n"
        f"Email: {payload.email}\n"
        f"Subject: {payload.subject.strip()}\n\n"
        f"Message:\n{payload.message.strip()}\n"
    )

    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail="Failed to deliver message via SMTP.",
        ) from exc

    return {"message": "Thank you! Your message has been sent successfully."}
