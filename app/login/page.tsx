"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"

const MOCK_OTP = "123456"

export default function LoginPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [error, setError] = useState("")
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])
  const router = useRouter()

  function handleSendOTP() {
    if (phone.length < 10) {
      setError(`Please enter a valid 10-digit number. You entered ${phone.length} digits.`)
      return
    }
    setError("")
    setStep("otp")
    setTimeout(() => otpRefs.current[0]?.focus(), 100)
  }

  function handleOtpChange(index: number, value: string) {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    setError("")
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  function handleVerify() {
    const entered = otp.join("")
    if (entered === MOCK_OTP) {
      router.push("/dashboard")
    } else {
      setError("Incorrect OTP. Please try again.")
    }
  }

  function handleBack() {
    setStep("phone")
    setOtp(["", "", "", "", "", ""])
    setError("")
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", background: "#f9f9f7" }}>
      <div style={{ background: "#fff", border: "0.5px solid rgba(0,0,0,0.1)", borderRadius: "16px", padding: "2rem", width: "100%", maxWidth: "380px" }}>

        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <div style={{ width: "52px", height: "52px", background: "#EAF3DE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: "24px" }}>🌿</div>
          <p style={{ fontSize: "20px", fontWeight: 500, color: "#1a1a1a", margin: 0 }}>Fresh 9</p>
          <p style={{ fontSize: "13px", color: "#888", margin: "4px 0 0" }}>Sign in to your account</p>
        </div>

        {step === "phone" && (
          <>
            <p style={{ fontSize: "14px", color: "#888", marginBottom: "12px" }}>Enter your registered mobile number</p>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
              <span style={{ background: "#f5f5f3", border: "0.5px solid rgba(0,0,0,0.1)", borderRadius: "8px", padding: "10px 12px", fontSize: "15px", color: "#888" }}>+91</span>
              <input
                type="tel"
                placeholder="98765 43210"
                maxLength={10}
                value={phone}
                onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setError("") }}
                onKeyDown={(e) => e.key === "Enter" && handleSendOTP()}
                style={{ flex: 1, padding: "10px 12px", fontSize: "15px", border: "0.5px solid rgba(0,0,0,0.15)", borderRadius: "8px", outline: "none", background: "#fff", color: "#1a1a1a" }}
              />
            </div>
            {error && <p style={{ color: "#A32D2D", fontSize: "13px", marginBottom: "8px" }}>{error}</p>}
            <button onClick={() => setStep("otp")} style={{ background: "#3B6D11", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontSize: "15px", fontWeight: 500, cursor: "pointer", width: "100%" }}>
              Send OTP
            </button>
            <p style={{ textAlign: "center", fontSize: "12px", color: "#aaa", marginTop: "12px" }}>You&apos;ll receive a 6-digit OTP on WhatsApp / SMS</p>
          </>
        )}

        {step === "otp" && (
          <>
            <p style={{ fontSize: "14px", color: "#888", marginBottom: "4px" }}>OTP sent to <strong>+91 {phone}</strong></p>
            <button onClick={handleBack} style={{ fontSize: "12px", color: "#3B6D11", background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: "1.25rem" }}>← Change number</button>
            <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "1.25rem" }}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { otpRefs.current[i] = el }}
                  type="tel"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  style={{ width: "44px", height: "52px", textAlign: "center", fontSize: "22px", fontWeight: 500, border: "0.5px solid rgba(0,0,0,0.15)", borderRadius: "8px", background: "#fff", color: "#1a1a1a", outline: "none" }}
                />
              ))}
            </div>
            <p style={{ fontSize: "12px", color: "#3B6D11", textAlign: "center", marginBottom: "1rem" }}>Use 123456 for this demo</p>
            {error && <p style={{ color: "#A32D2D", fontSize: "13px", textAlign: "center", marginBottom: "8px" }}>{error}</p>}
            <button
              onClick={handleVerify}
              disabled={otp.join("").length < 6}
              style={{ background: otp.join("").length < 6 ? "#B4B2A9" : "#3B6D11", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontSize: "15px", fontWeight: 500, cursor: otp.join("").length < 6 ? "not-allowed" : "pointer", width: "100%" }}
            >
              Verify & Login
            </button>
          </>
        )}

      </div>
    </div>
  )
}