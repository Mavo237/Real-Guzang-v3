export const metadata = {
  title: 'GUZANG COOPERATIVE - Save, Borrow, Grow',
  description: 'GUZANG COOPERATIVE - Premium Cooperative Banking in Buea, Cameroon. Save with MoMo, Request Loans, Track Shares.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#0A0A0A' }}>
        {children}
      </body>
    </html>
  )
}
