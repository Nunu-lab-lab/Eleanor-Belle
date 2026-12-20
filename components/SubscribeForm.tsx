"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage("You're on the list 🧡");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Couldn't connect. Please try again.");
    }
  }

  return (
    <div className="subscribe">
      <form className="subscribe-form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="email"
          name="email"
          placeholder="Your email"
          aria-label="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === "loading"}
        />
        <button className="btn" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Notify me"}
        </button>
      </form>

      <p className="subscribe-note">
        Be the first to know when the Fashion Designer box launches. No spam.
      </p>

      {message && (
        <div
          className="subscribe-feedback-overlay"
          onClick={() => {
            setMessage("");
            setStatus("idle");
          }}
        >
          <div
            className="subscribe-feedback"
            role="alertdialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="subscribe-feedback-close"
              onClick={() => {
                setMessage("");
                setStatus("idle");
              }}
              aria-label="Close"
            >
              ×
            </button>

            <div className="subscribe-feedback-icon">
              {status === "success" ? "🧡" : "♡"}
            </div>

            <h3>
              {status === "success" ? "You're on the list!" : "Oops!"}
            </h3>

            <p>{message}</p>

            <button
              className="btn"
              onClick={() => {
                setMessage("");
                setStatus("idle");
              }}
            >
              {status === "success" ? "Lovely!" : "Try again"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}