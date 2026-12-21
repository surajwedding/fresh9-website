"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

const customer = { name: "Rahul", initials: "RS", phone: "+91 98765 43210", address: "Dispur, Guwahati", deliveryTime: "Before 8:30 AM", memberSince: "April 2026" }
const metrics = { totalOrders: 24, daysLeft: 11, totalSpent: 2847, tomorrowDelivery: true }
const orders = [
  { id: 1, items: "Green Detox + Fruit Bowl", date: "Today, 8:12 AM", status: "Delivered", badgeBg: "#e8f5d6", badgeColor: "#3B6D11", amount: 208 },
  { id: 2, items: "Power Morning Combo", date: "Yesterday, 8:05 AM", status: "Delivered", badgeBg: "#e8f5d6", badgeColor: "#3B6D11", amount: 189 },
  { id: 3, items: "Morning Energy + Oats", date: "8 Jun, 7:58 AM", status: "Delivered", badgeBg: "#e8f5d6", badgeColor: "#3B6D11", amount: 218 },
  { id: 4, items: "Green Detox", date: "7 Jun, 8:20 AM", status: "Delayed", badgeBg: "#fef3cd", badgeColor: "#856404", amount: 89 },
]
const payments = [
  { id: 1, plan: "30 Day Plan", date: "15 May 2026", method: "UPI", amount: 2699 },
  { id: 2, plan: "15 Day Plan", date: "1 May 2026", method: "UPI", amount: 1499 },
  { id: 3, plan: "7 Day Trial", date: "20 Apr 2026", method: "WhatsApp", amount: 699 },
]
const upcoming = [
  { date: "Tomorrow (Wed, 11 Jun)", off: false },
  { date: "Thu, 12 Jun", off: false },
  { date: "Fri, 13 Jun", off: false },
  { date: "Sun, 15 Jun", off: true },
]

const tabs = [
  { id: "orders", label: "📦 Orders" },
  { id: "subscription", label: "🔄 Subscription" },
  { id: "payments", label: "💳 Payments" },
  { id: "profile", label: "👤 Profile" },
]

export default function DashboardPage() {
  const [tab, setTab] = useState("orders")
  const router = useRouter()

  const card: React.CSSProperties = { background: "#fff", border: "1px solid #e2eeda", borderRadius: "16px", padding: "1.25rem 1.5rem", marginBottom: "12px" }
  const badge = (bg: string, color: string): React.CSSProperties => ({ background: bg, color, fontSize: "12px", padding: "4px 12px", borderRadius: "20px", fontWeight: 600, whiteSpace: "nowrap" })

  return (
    <div style={{ minHeight: "100vh", background: "#f7faf4", fontFamily: "var(--font-geist-sans, sans-serif)" }}>

      <div style={{ background: "#fff", borderBottom: "1px solid #e2eeda", padding: "0 1.5rem" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          <Image src="/logo.png" alt="Fresh 9" width={80} height={40} style={{ objectFit: "contain" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "36px", height: "36px", background: "#e8f5d6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 600, color: "#3B6D11" }}>{customer.initials}</div>
            <button onClick={() => router.push("/login")} style={{ fontSize: "13px", color: "#6b7c61", background: "none", border: "1px solid #d4e8c2", borderRadius: "8px", padding: "6px 14px", cursor: "pointer", fontFamily: "inherit" }}>Logout</button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "1.5rem 1rem 3rem" }}>

        <div style={{ marginBottom: "1.5rem" }}>
          <p style={{ fontSize: "22px", fontWeight: 700, margin: "0 0 2px", color: "#1a1a1a" }}>Good morning, {customer.name} 🌿</p>
          <p style={{ fontSize: "13px", color: "#6b7c61", margin: 0 }}>Fresh 9 member since {customer.memberSince}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "1.5rem" }}>
          {[
            { label: "Total orders", value: String(metrics.totalOrders), green: false },
            { label: "Days left", value: String(metrics.daysLeft), green: true },
            { label: "Total spent", value: `₹${metrics.totalSpent.toLocaleString("en-IN")}`, green: false },
            { label: "Tomorrow", value: "On ✓", green: true },
          ].map((m, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #e2eeda", borderRadius: "12px", padding: "14px 12px" }}>
              <p style={{ fontSize: "11px", color: "#6b7c61", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{m.label}</p>
              <p style={{ fontSize: "20px", fontWeight: 700, margin: 0, color: m.green ? "#3B6D11" : "#1a1a1a" }}>{m.value}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px", marginBottom: "1.25rem", flexWrap: "wrap" }}>
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "8px 18px", borderRadius: "20px", fontSize: "13px", fontWeight: 500, cursor: "pointer", border: "1px solid", borderColor: tab === t.id ? "#3B6D11" : "#d4e8c2", background: tab === t.id ? "#3B6D11" : "#fff", color: tab === t.id ? "#fff" : "#6b7c61", fontFamily: "inherit", transition: "all 0.15s" }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "orders" && (
          <div style={card}>
            <p style={{ fontSize: "15px", fontWeight: 600, margin: "0 0 1rem", color: "#1a1a1a" }}>Recent orders</p>
            {orders.map((o, i) => (
              <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < orders.length - 1 ? "1px solid #f0f6ea" : "none" }}>
                <div>
                  <p style={{ fontSize: "14px", margin: 0, color: "#1a1a1a", fontWeight: 500 }}>{o.items}</p>
                  <p style={{ fontSize: "12px", color: "#6b7c61", margin: "3px 0 0" }}>{o.date}</p>
                </div>
                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "5px" }}>
                  <span style={badge(o.badgeBg, o.badgeColor)}>{o.status}</span>
                  <p style={{ fontSize: "14px", fontWeight: 600, margin: 0, color: "#1a1a1a" }}>₹{o.amount}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "subscription" && (
          <>
            <div style={card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <p style={{ fontSize: "15px", fontWeight: 600, margin: 0, color: "#1a1a1a" }}>30 Day Plan</p>
                <span style={badge("#e8f5d6", "#3B6D11")}>Active</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "16px" }}>
                {[["Started", "15 May", false], ["Renews on", "21 Jun", false], ["Deliveries done", "15 / 26", false], ["Remaining", "11", true]].map(([label, val, green], i) => (
                  <div key={i} style={{ background: "#f7faf4", borderRadius: "10px", padding: "12px" }}>
                    <p style={{ fontSize: "11px", color: "#6b7c61", margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</p>
                    <p style={{ fontSize: "16px", fontWeight: 700, margin: 0, color: green ? "#3B6D11" : "#1a1a1a" }}>{val}</p>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: "12px", color: "#6b7c61", marginBottom: "6px" }}>Delivery progress</p>
              <div style={{ height: "8px", background: "#e2eeda", borderRadius: "4px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "58%", background: "#3B6D11", borderRadius: "4px" }} />
              </div>
              <p style={{ fontSize: "11px", color: "#9aab8a", marginTop: "5px", textAlign: "right" }}>15 of 26 complete</p>
            </div>
            <div style={card}>
              <p style={{ fontSize: "15px", fontWeight: 600, margin: "0 0 12px", color: "#1a1a1a" }}>Upcoming deliveries</p>
              {upcoming.map((u, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < upcoming.length - 1 ? "1px solid #f0f6ea" : "none" }}>
                  <span style={{ fontSize: "13px", color: "#1a1a1a" }}>{u.date}</span>
                  <span style={u.off ? badge("#f5f5f3", "#888") : badge("#e8f5d6", "#3B6D11")}>{u.off ? "Day off" : "Confirmed"}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "payments" && (
          <div style={card}>
            <p style={{ fontSize: "15px", fontWeight: 600, margin: "0 0 1rem", color: "#1a1a1a" }}>Payment history</p>
            {payments.map((p, i) => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < payments.length - 1 ? "1px solid #f0f6ea" : "none" }}>
                <div>
                  <p style={{ fontSize: "14px", fontWeight: 500, margin: 0, color: "#1a1a1a" }}>{p.plan}</p>
                  <p style={{ fontSize: "12px", color: "#6b7c61", margin: "3px 0 0" }}>{p.date} · {p.method}</p>
                </div>
                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "5px" }}>
                  <p style={{ fontSize: "14px", fontWeight: 700, margin: 0, color: "#1a1a1a" }}>₹{p.amount.toLocaleString("en-IN")}</p>
                  <span style={badge("#e8f5d6", "#3B6D11")}>Paid</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "profile" && (
          <div style={card}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.25rem" }}>
              <div style={{ width: "52px", height: "52px", background: "#e8f5d6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 700, color: "#3B6D11", flexShrink: 0 }}>{customer.initials}</div>
              <div>
                <p style={{ fontSize: "17px", fontWeight: 700, margin: 0, color: "#1a1a1a" }}>{customer.name} Sharma</p>
                <p style={{ fontSize: "13px", color: "#6b7c61", margin: "3px 0 0" }}>{customer.phone}</p>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #f0f6ea", paddingTop: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "📍 Address", value: customer.address, green: false },
                { label: "⏰ Delivery time", value: customer.deliveryTime, green: false },
                { label: "💬 WhatsApp", value: customer.phone, green: true },
                { label: "📅 Member since", value: customer.memberSince, green: false },
              ].map((row, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                  <span style={{ color: "#6b7c61" }}>{row.label}</span>
                  <span style={{ fontWeight: 500, color: row.green ? "#3B6D11" : "#1a1a1a" }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}