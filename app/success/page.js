"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const [orderId, setOrderId] = useState("")

  useEffect(() => {
    // พยายามดึง Order ID จาก URL หรือสุ่มขึ้นมาเพื่อให้ดูสมจริง
    const id = searchParams.get("id")
    if (id) {
      setOrderId(id)
    } else {
      // สุ่มเลข Order ID ถ้าไม่มีใน URL (ตัวอย่าง: SUSHI-1234)
      setOrderId(`SUSHI-${Math.floor(1000 + Math.random() * 9000)}`)
    }

    // ✅ ล้างตะกร้าสินค้าหลังชำระเงินสำเร็จ
    localStorage.removeItem("cart")
  }, [searchParams])

  return (
    <div className="container" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      backgroundColor: '#0f0f0f', // พื้นหลังเข้ม
      color: '#fff',
      padding: '20px'
    }}>
      <div style={{
        textAlign: 'center',
        padding: '50px 30px',
        backgroundColor: '#1a1a1a', // การ์ดสีเทาเข้ม
        borderRadius: '30px',
        boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
        width: '100%',
        maxWidth: '400px', // จำกัดความกว้าง
        border: '1px solid #333'
      }}>
        
        {/* ✅ ส่วนไอคอนเครื่องหมายถูกสีเขียว (เหมือนใน image_10.png) */}
        <div style={{
          width: '90px',
          height: '90px',
          backgroundColor: 'rgba(34, 197, 94, 0.15)', // สีเขียวจางๆ
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '0 auto 30px',
          border: '2px solid #22c55e'
        }}>
          <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>

        {/* ✅ หัวข้อ (สไตล์ bold เหมือน image_10.png) */}
        <h1 className="title" style={{ 
          fontSize: '32px', 
          fontWeight: '900', 
          marginBottom: '10px',
          color: '#fff' 
        }}>
          ชำระเงินเรียบร้อย!
        </h1>
        
        {/* ข้อความบรรยายจางๆ */}
        <p style={{ 
          color: '#aaa', 
          fontSize: '16px', 
          marginBottom: '40px',
          lineHeight: '1.6' 
        }}>
          ขอบคุณที่ไว้วางใจใช้บริการร้านซูชิของเรา<br/>
        </p>

        {/* ✅ ปุ่มกลับหน้าแรก (สไตล์ Pilled เหมือน image_10.png) */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <button className="btn" style={{ 
            width: '100%', 
            padding: '18px', 
            borderRadius: '50px', // ทรงวงรี
            fontSize: '17px',
            fontWeight: 'bold',
            backgroundColor: '#22c55e', // สีเขียวสด
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            boxShadow: '0 10px 25px rgba(34, 197, 94, 0.3)',
            transition: 'all 0.2s'
          }}>
            กลับสู่หน้าหลัก
          </button>
        </Link>
        
        {/* แสดง Order ID เล็กๆ ด้านล่าง */}
        <p style={{ marginTop: '25px', color: '#444', fontSize: '13px', fontStyle: 'italic' }}>
          {orderId}
        </p>
      </div>
    </div>
  )
}