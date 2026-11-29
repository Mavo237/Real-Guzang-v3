'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const saved = localStorage.getItem('guzang_user')
    if (!saved) {
      router.push('/')
      return
    }
    setUser(JSON.parse(saved))
  }, [])

  if (!user) return <div style={{ padding: 30, textAlign: 'center', fontFamily: 'sans-serif' }}>Loading...</div>

  const logout = () => {
    localStorage.removeItem('guzang_user')
    router.push('/')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F5F5', fontFamily: 'sans-serif', paddingBottom: 30 }}>
      <div style={{ background: '#0A0A0A', padding: '20px 20px 30px', borderRadius: '0 0 28px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 480, margin: '0 auto' }}>
          <div>
            <p style={{ color: '#FFD700', fontSize: 11, letterSpacing: 2, margin: 0 }}>GUZANG COOPERATIVE</p>
            <h1 style={{ color: '#fff', fontSize: 20, margin: '6px 0 0' }}>Hello, {user.full_name?.split(' ')[0] || 'Member'} 👋</h1>
          </div>
          <div onClick={logout} style={{ width: 44, height: 44, background: '#FFD700', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 18, cursor: 'pointer' }}>{user.full_name?.[0] || 'G'}</div>
        </div>

        <div style={{ background: '#FFD700', maxWidth: 480, margin: '20px auto 0', borderRadius: 20, padding: 20 }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 'bold', opacity: 0.7 }}>TOTAL SAVINGS</p>
          <h1 style={{ margin: '8px 0 0', fontSize: 36 }}>{Number(user.total_savings || 250000).toLocaleString()} FCFA</h1>
          <p style={{ margin: '8px 0 0', fontSize: 13 }}>Member ID: {user.member_id || 'GZ-001'} • Buea Branch</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button onClick={() => router.push('/pay')} style={{ flex: 1, background: '#000', color: '#fff', padding: 12, border: 'none', borderRadius: 10, fontWeight: 'bold' }}>+ Save Money</button>
            <button style={{ flex: 1, background: '#fff', color: '#000', padding: 12, border: 'none', borderRadius: 10, fontWeight: 'bold' }}>Withdraw</button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '18px 18px 0' }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, background: '#fff', borderRadius: 16, padding: 16, textAlign: 'center' }}><p style={{ fontSize: 12, color: '#666', margin: 0 }}>LOANS</p><b>{Number(user.total_loans || 0).toLocaleString()} FCFA</b></div>
          <div style={{ flex: 1, background: '#fff', borderRadius: 16, padding: 16, textAlign: 'center' }}><p style={{ fontSize: 12, color: '#666', margin: 0 }}>SHARES</p><b>{Number(user.total_shares || 50000).toLocaleString()}</b></div>
          <div style={{ flex: 1, background: '#fff', borderRadius: 16, padding: 16, textAlign: 'center' }}><p style={{ fontSize: 12, color: '#666', margin: 0 }}>STATUS</p><b style={{ color: '#00A651' }}>{user.status || 'Active'} ✓</b></div>
        </div>

        <h3 style={{ margin: '22px 0 12px' }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div onClick={() => router.push('/pay')} style={{ background: '#fff', padding: 16, borderRadius: 16, cursor: 'pointer' }}><p style={{ fontSize: 22, margin: 0 }}>💰</p><b>Pay with MoMo</b><p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>MTN MoMo / Orange</p></div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 16 }}><p style={{ fontSize: 22, margin: 0 }}>📄</p><b>Request Loan</b><p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>Apply in 2 mins</p></div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 16 }}><p style={{ fontSize: 22, margin: 0 }}>🧾</p><b>History</b><p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>All payments</p></div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 16 }}><p style={{ fontSize: 22, margin: 0 }}>💬</p><b>Support</b><p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>Chat on WhatsApp</p></div>
        </div>

        <h3 style={{ margin: '22px 0 12px' }}>Recent Activity</h3>
        <div style={{ background: '#fff', borderRadius: 16, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 12, borderBottom: '1px solid #eee' }}><span>💰 Savings Deposit<br/><small style={{ color: '#888' }}>Today • MoMo</small></span><b style={{ color: '#00A651' }}>+10,000</b></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12 }}><span>📄 Loan Repayment<br/><small style={{ color: '#888' }}>Yesterday</small></span><b>-5,000</b></div>
        </div>

        <button onClick={logout} style={{ width: '100%', marginTop: 20, padding: 12, background: '#fff', border: '1px solid #ddd', borderRadius: 12, fontWeight: 'bold' }}>Logout</button>
        <p style={{ textAlign: 'center', color: '#999', fontSize: 12, marginTop: 16 }}>GUZANG COOPERATIVE • Buea, Cameroon</p>
      </div>
    </div>
  )
}
