'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Pay() {
  const [amount, setAmount] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handlePay = async () => {
    if (!amount || !phone) return alert('Enter amount and MoMo number')
    setLoading(true)

    // For now, show Fapshi popup simulation
    // When you get Fapshi keys, we go connect real API here
    setTimeout(() => {
      setLoading(false)
      alert(`Fapshi MoMo Request Sent!\n\nAmount: ${amount} FCFA\nTo: ${phone}\n\nCheck your phone and approve with your MoMo PIN.`)
      router.push('/dashboard')
    }, 1500)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F5F5', fontFamily: 'sans-serif', padding: 20 }}>
      <div style={{ maxWidth: 450, margin: '0 auto' }}>
        <button onClick={() => router.push('/dashboard')} style={{ background: 'none', border: 'none', fontSize: 16, cursor: 'pointer' }}>← Back</button>

        <div style={{ background: '#0A0A0A', borderRadius: 20, padding: 22, marginTop: 16, textAlign: 'center' }}>
          <p style={{ color: '#FFD700', fontSize: 11, letterSpacing: 2, margin: 0 }}>GUZANG COOPERATIVE</p>
          <h2 style={{ color: '#fff', margin: '10px 0 0' }}>Save Money with MoMo</h2>
          <p style={{ color: '#aaa', fontSize: 13 }}>MTN MoMo • Orange Money • Fapshi Secured</p>
        </div>

        <div style={{ background: '#fff', borderRadius: 20, padding: 22, marginTop: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 'bold' }}>AMOUNT (FCFA)</label>
          <input value={amount} onChange={e => setAmount(e.target.value)} type="number" placeholder="e.g. 10000" style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #E5E7EB', margin: '8px 0 16px', fontSize: 18, fontWeight: 'bold', boxSizing: 'border-box' }} />

          <label style={{ fontSize: 12, fontWeight: 'bold' }}>MOMO NUMBER</label>
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 670 000 000" style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #E5E7EB', margin: '8px 0 16px', fontSize: 15, boxSizing: 'border-box' }} />

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {['5000', '10000', '25000', '50000'].map(v => (
              <button key={v} onClick={() => setAmount(v)} style={{ flex: 1, padding: 10, borderRadius: 10, border: amount === v ? '2px solid #FFD700' : '1px solid #eee', background: amount === v ? '#FFF8E1' : '#fff', fontWeight: 'bold', cursor: 'pointer' }}>{Number(v).toLocaleString()}</button>
            ))}
          </div>

          <button onClick={handlePay} style={{ width: '100%', background: '#FFD700', padding: 15, border: 'none', borderRadius: 12, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }}>
            {loading ? 'Sending MoMo Request...' : `Pay ${amount ? Number(amount).toLocaleString() + ' FCFA' : ''} →`}
          </button>

          <p style={{ fontSize: 12, color: '#888', textAlign: 'center', marginTop: 14 }}>🔒 You go receive a prompt for your phone. Approve with your MoMo PIN.</p>
        </div>
      </div>
    </div>
  )
}
