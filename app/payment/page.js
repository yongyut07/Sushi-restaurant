"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "../../components/Navbar"

export default function Payment() {
  const router = useRouter()
  const [order, setOrder] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // ดึงข้อมูลจาก localStorage
    const data = JSON.parse(localStorage.getItem("order")) || []
    setOrder(data)
  }, [])

  // คำนวณราคาทั้งหมดและจำนวนชิ้น
  const total = order.reduce((s, i) => s + i.qty * i.price, 0)
  const count = order.reduce((s, i) => s + i.qty, 0)

  const pay = () => {
    setLoading(true)
    // จำลองการตรวจสอบการชำระเงิน 1.5 วินาที
    setTimeout(() => {
      localStorage.removeItem("cart")
      localStorage.removeItem("order")
      router.push("/success")
    }, 1500)
  }

  return (
    <div className="container" style={{ backgroundColor: '#121212', minHeight: '100vh', color: '#fff', paddingBottom: '40px' }}>
      <Navbar count={count} />

      <h1 className="title" style={{ textAlign: 'center', margin: '30px 0', fontSize: '28px' }}>Payment</h1>

      {/* ✅ QR Section - ปรับขนาดให้เล็กลงและสแกนง่าย */}
      <div className="qr" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '30px' 
      }}>
        <div style={{ 
          background: '#fff', 
          padding: '12px', 
          borderRadius: '20px', 
          display: 'inline-block',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
        }}>
          <img 
            src="/qr.png" 
            alt="QR Code" 
            style={{ 
              width: '180px', // ✅ ขนาดพอดีคำ ไม่ล้นจอ
              height: '180px', 
              objectFit: 'contain',
              display: 'block'
            }} 
          />
        </div>
      </div>

      {/* ✅ รายการอาหาร Card */}
      <div className="payment-card" style={{ 
        background: '#1e1e1e', 
        margin: '0 auto 30px', 
        padding: '20px', 
        borderRadius: '20px', 
        maxWidth: '400px',
        border: '1px solid #333'
      }}>
        <h3 className="list-title" style={{ fontSize: '16px', color: '#888', marginBottom: '15px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
          🧾 รายการสั่งซื้อ
        </h3>

        <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '15px' }}>
          {order.map(item => (
            <div key={item.id} className="row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                <span style={{ fontSize: '15px', fontWeight: '500' }}>{item.name}</span>
                <small style={{ color: '#aaa', fontSize: '12px' }}>x{item.qty}</small>
              </div>
              <span style={{ fontSize: '15px', color: '#fff' }}>
                {(item.qty * item.price).toLocaleString()}฿
              </span>
            </div>
          ))}
        </div>

        <div className="divider" style={{ height: '1px', background: '#333', margin: '15px 0' }}></div>

        <div className="total" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '20px', fontWeight: 'bold', color: '#fbbf24' }}>
          <span style={{ color: '#fff', fontSize: '16px', fontWeight: 'normal' }}>ยอดชำระเงินทั้งหมด:</span>
          {total.toLocaleString()}฿
        </div>
      </div>

      {/* ✅ ปุ่มยืนยัน */}
      <div style={{ maxWidth: '400px', margin: '0 auto', padding: '0 20px' }}>
        <button 
          className={`btn ${loading ? "loading" : ""}`} 
          onClick={pay}
          disabled={loading || order.length === 0}
          style={{ 
            width: '100%', 
            padding: '16px', 
            borderRadius: '50px', 
            border: 'none', 
            backgroundColor: loading ? '#444' : '#22c55e', 
            color: '#fff', 
            fontSize: '16px', 
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s'
          }}
        >
          {loading ? "กำลังตรวจสอบ..." : "ยืนยันการชำระเงิน"}
        </button>
        
        <button 
          onClick={() => router.back()}
          style={{ width: '100%', background: 'none', border: 'none', color: '#666', marginTop: '15px', fontSize: '14px', cursor: 'pointer' }}
        >
          ย้อนกลับ
        </button>
      </div>
    </div>
  )
}