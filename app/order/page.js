"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "../../components/Navbar"

export default function OrderPage() {
  const router = useRouter()
  const [order, setOrder] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("order")) || []
    setOrder(data)
  }, [])

  const total = order.reduce((s, i) => s + i.qty * i.price, 0)
  const count = order.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="container">
      <Navbar count={count} />

      <h1>Order</h1>

      {order.length === 0 && <p>ยังไม่มีรายการ</p>}

      {order.map(item => (
        <div key={item.name} className="card">
          <h3>{item.name}</h3>
          <p>{item.qty} x {item.price}฿</p>
        </div>
      ))}

      <h2>Total: {total}฿</h2>

      <button className="btn" onClick={() => router.push("/menu")}>
        สั่งเพิ่ม
      </button>

      <button className="btn" onClick={() => router.push("/payment")}>
        เช็คบิล
      </button>
    </div>
  )
}