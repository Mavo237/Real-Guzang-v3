'use client'
import { useState } from 'react'

export default function Home() {
  const [phone, setPhone] = useState('')
  const [pin, setPin] = useState('')

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: 'sans-serif' }}>
      
      {/* LOGO */}
      <div style={{ textAlign: 'center', marginBottom: 25 }}>
        <div style={{ width: 70, height: 70, background: '#FFD700', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 'bold', margin: '0 auto', boxShadow: '0 10px 30px rgba(255,215,0,0.3)' }}>G</div>
        <h1 style={{ color: '#fff', fontSize: 26, margin: '15px 0 0', letterSpacing: 1 }}>GUZANG COOPERATIVE</h1>
        <p style={{ color: '#FFD700', fontSize: 11, letterSpacing: 3, margin: '6px 0 0' }}>COOPERATIVE • BUEA • CAMEROON</p>
      </div>

      {/* WHITE CARD */}
      <div style={{ background: '#fff', width: '100%', maxWidth: 400, borderRadius: 24, padding: 28, boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
        <h2 style={{ margin: 0, fontSize: 22, color: '#111' }}>Welcome Back</h2>
        <p style={{ color: '#666', fontSize: 14, margin: '8px 0 20px' }}>Login to see your savings securely.</p>

        <label style={{ fontSize: 12, fontWeight: 'bold', color: '#111' }}>PHONE NUMBER</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 670 000 000" style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #E5E7EB', margin: '8px 0 16px', fontSize: 15, boxSizing: 'border-box' }} />

        <label style={{ fontSize: 12, fontWeight: 'bold', color: '#111' }}>PIN / PASSWORD</label>
        <input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="••••" style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #E5E7EB', margin: '8px 0 20px', fontSize: 15, boxSizing: 'border-box' }} />

        <button style={{ width: '100%', background: '#FFD700', color: '#000', padding: 15, border: 'none', borderRadius: 12, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }}>Login Securely →</button>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
          <span style={{ fontSize: 13, color: '#666' }}>New member?</span>
          <span style={{ fontSize: 13, color: '#000', fontWeight: 'bold', textDecoration: 'underline' }}>Register on WordPress</span>
        </div>

        <div style={{ background: '#F9FAFB', borderRadius: 12, padding: 12, marginTop: 20, textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: '#666', margin: 0 }}>🔒 Secured by GUZANG COOPERATIVE • Fapshi MoMo • Supabase</p>
        </div>
      </div>

      {/* FOOTER */}
      <p style={{ color: '#888', fontSize: 12, marginTop: 20, textAlign: 'center' }}>GUZANG COOPERATIVE • Buea, Cameroon<br/>Powered by KHALIFA Tech</p>
    </div>
  )
}
