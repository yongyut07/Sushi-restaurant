"use client"
import { useState, useEffect } from "react"
import Navbar from "../../components/Navbar"
import CartItem from "../../components/CartItem"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const router = useRouter()
  const [cart, setCart] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || []
    setCart(data)
  }, [])

  const inc = id => {
    const newCart = cart.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i)
    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }

  const dec = id => {
    const newCart = cart.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0)
    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }

  const totalQty = cart.reduce((s, i) => s + i.qty, 0)
  const totalPrice = cart.reduce((s, i) => s + i.qty * i.price, 0)

  // --- ส่วนที่ปรับปรุง: ฟังก์ชันยืนยันสั่งซื้อและบันทึกลง Database ---
  const submitOrder = async () => {
    if (cart.length === 0) return;

    // 1. เตรียมข้อมูลที่จะบันทึกลง Database
    const orderData = {
      items: cart.map(i => `${i.name} x${i.qty}`).join(", "), // รวมรายการเป็น String เช่น "แซลมอน x2, ทูน่า x1"
      total: totalPrice
    };

    try {
      // 2. ส่งข้อมูลไปที่ API Route
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });

      if (res.ok) {
        // 3. ถ้าบันทึกลง DB สำเร็จ ทำ Logic เก็บประวัติลง localStorage ต่อตามเดิม
        const oldOrder = JSON.parse(localStorage.getItem("order")) || [];
        const newOrder = [...oldOrder];
        cart.forEach(item => {
          const exist = newOrder.find(i => i.id === item.id);
          if (exist) { exist.qty += item.qty; } 
          else { newOrder.push(item); }
        });

        localStorage.setItem("order", JSON.stringify(newOrder));
        localStorage.setItem("cart", JSON.stringify([]));
        
        // เมื่อทุกอย่างเสร็จสิ้น นำทางไปหน้า order
        router.push("/order");
      } else {
        alert("บันทึกลง Database ไม่สำเร็จ (ตรวจสอบ API ของคุณ)");
      }
    } catch (error) {
      console.error("Database Error:", error);
      alert("เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล");
    }
  };
  // -----------------------------------------------------------

  return (
    <div className="container" style={{ paddingBottom: '120px' }}>
      <Navbar count={totalQty} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 className="title" style={{ margin: 0 }}>My Cart</h1>
        {cart.length > 0 && (
          <button onClick={() => {setCart([]); localStorage.setItem("cart", "[]")}} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}>
            ล้างตะกร้า
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 0' }}>
          <p style={{ color: '#666' }}>ไม่มีสินค้าในตะกร้า</p>
        </div>
      ) : (
        <>
          <div className="menu-list">
            {cart.map(i => (
              <CartItem key={i.id} item={i} inc={inc} dec={dec} />
            ))}
          </div>

          <button 
            className="btn btn-sticky" 
            onClick={submitOrder}
          >
            ยืนยันสั่งอาหาร ({totalQty} ชิ้น) - {totalPrice.toLocaleString()}฿
          </button>
        </>
      )}
    </div>
  )
}