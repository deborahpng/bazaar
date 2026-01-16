import React, { useState } from "react";
import "./Newsletter.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");

    setTimeout(() => {
      console.log("Newsletter Subscription for:", email);
      setStatus("success");
      setEmail(""); 
    }, 1500);
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-box">
        {status === "success" ? (
          <div className="newsletter-success">
            <h2>You're on the list! 🎉</h2>
            <p>Thanks for joining UniBazaar. We'll send the best campus deals your way soon.</p>
            <button onClick={() => setStatus("idle")} className="back-btn">Subscribe another email</button>
          </div>
        ) : (
          <>
            <h2>Stay in the Loop 📩</h2>
            <p>
              Get latest campus deals, new items and affordable prices delivered
              straight to your inbox.
            </p>

            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your campus email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === "loading"}
              />
              <button type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Joining..." : "Subscribe"}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}