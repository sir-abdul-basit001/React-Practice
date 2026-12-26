import { useState } from "react"

import "./LoginSignup.css"

const LoginSignup = () => {
  const [action, setAction] = useState("LogIn")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(`${action} form submitted`)
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-subtitle">WELCOME BACK</span>
          <h1>{action === "LogIn" ? "Hello Again!" : "Create Account"}</h1>
          <p>
            {action === "LogIn"
              ? "Enter your details to access your account."
              : "Join us today and get started."}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={action === "LogIn" ? "active" : ""}
            onClick={() => setAction("LogIn")}
          >
            Login
          </button>

          <button
            type="button"
            className={action === "SignUp" ? "active" : ""}
            onClick={() => setAction("SignUp")}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {action === "SignUp" && (
            <div className="auth-input">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>
          )}

          <div className="auth-input">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-input">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          {action === "LogIn" && (
            <div className="forgot-password">
              <span>Forgot password?</span>
              <button type="button">Reset Password</button>
            </div>
          )}

          <button className="submit-btn" type="submit">
            {action === "LogIn" ? "Login to Account" : "Create Account"}
            <span>→</span>
          </button>
        </form>

        <div className="auth-footer">
          {action === "LogIn"
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => setAction(action === "LogIn" ? "SignUp" : "LogIn")}
          >
            {action === "LogIn" ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </main>
  )
}

export default LoginSignup
