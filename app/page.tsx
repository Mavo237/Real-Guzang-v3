'use client'
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [phone, setPhone] = useState('')
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!phone || !pin) return alert('Enter phone and PIN')
    setLoading(true)

    // DEMO LOGIN - Works even without Supabase keys
    if (phone === '670000000' && pin === '1234') {
      localStorage.setItem('guzang_user', JSON.stringify({ full_name: 'Khalifa James', phone, member_id: 'GZ-001' }))
      router.push('/dashboard')
      return
    }

    // REAL LOGIN - From Supabase members table
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .eq('phone', phone)
      .eq('pin', pin)
      .single()

    setLoading(false)

    if (error || !data) {
      alert('Wrong phone or PIN. Try demo: 670000000 / 1234')
      return
    }

    localStorage.setItem('guzang_user', JSON.stringify(data))
    router.push('/dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center', marginBottom: 25 }}>
        <div style={{ width: 70, height: 70, background: '#FFD700', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 'bold', margin: '0 auto' }}>G</div>
        <h1 style={{ color: '#fff', fontSize: 26, margin: '15px 0 0', letterSpacing: 1 }}>GUZANG COOPERATIVE</h1>
        <p style={{ color: '#FFD700', fontSize: 11, letterSpacing: 3, margin: '6px 0 0' }}>COOPERATIVE • BUEA • CAMEROON</p>
      </div>

      <div style={{ background: '#fff', width: '100%', maxWidth: 400, borderRadius: 24, padding: 28 }}>
        <h2 style={{ margin: 0, fontSize: 22 }}>Welcome Back</h2>
        <p style={{ color: '#666', fontSize: 14, margin: '8px 0 20px' }}>Login to see your savings securely.</p>

        <label style={{ fontSize: 12, fontWeight: 'bold' }}>PHONE NUMBER</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 670 000 000" style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #E5E7EB', margin: '8px 0 16px', fontSize: 15, boxSizing: 'border-box' }} />

        <label style={{ fontSize: 12, fontWeight: 'bold' }}>PIN / PASSWORD</label>
        <input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="••••" style={{ width: '100%', padding: 14, borderRadius: 12, border: '1px solid #E5E7EB', margin: '8px 0 20px', fontSize: 15, boxSizing: 'border-box' }} />

        <button onClick={handleLogin} style={{ width: '100%', background: '#FFD700', color: '#000', padding: 15, border: 'none', borderRadius: 12, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }}>
          {loading ? 'Checking...' : 'Login Securely →'}
        </button>

        <div style={{ background: '#FFF8E1', borderRadius: 12, padding: 12, marginTop: 16, textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: '#666', margin: 0 }}>Demo Login: <b>670000000 / 1234</b></p>
        </div>

        <div style={{ background: '#F9FAFB', borderRadius: 12, padding: 12, marginTop: 12, textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: '#666', margin: 0 }}>🔒 Secured by GUZANG COOPERATIVE • Fapshi MoMo • Supabase</p>
        </div>
      </div>
      <p style={{ color: '#888', fontSize: 12, marginTop: 20, textAlign: 'center' }}>GUZANG COOPERATIVE • Buea, Cameroon<br/>Powered by KHALIFA Tech</p>
    </div>
  )
}
