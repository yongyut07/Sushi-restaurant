"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "../../components/Navbar"
import FoodCard from "../../components/FoodCard"

export default function MenuPage() {
  const router = useRouter()
  const [cart, setCart] = useState([])
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  const categories = ["MAIN DISH", "DESSERT", "DRINKS"]

  useEffect(() => {
    // 1. ดึงข้อมูลตะกร้าจาก LocalStorage
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    
    // 2. ป้องกันการรันซ้ำ
    let isMounted = true

    async function fetchFoods() {
      try {
        const res = await fetch("/api/foods")
        if (!res.ok) throw new Error("API Connection Failed")
        const data = await res.json()
        
        if (isMounted) {
          setFoods(data)
          setLoading(false)
        }
      } catch (error) {
        console.error("Fetch error:", error)
        if (isMounted) setLoading(false)
      }
    }

    fetchFoods()
    return () => { isMounted = false }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const add = (f) => {
    let newCart = [...cart]
    const exist = newCart.find(i => i.id === f.id)
    exist ? (newCart = newCart.map(i => i.id === f.id ? {...i, qty: i.qty + 1} : i)) : newCart.push({...f, qty: 1})
    setCart(newCart)
  }

  const inc = (id) => setCart(cart.map(i => i.id === id ? {...i, qty: i.qty + 1} : i))
  const dec = (id) => setCart(cart.map(i => i.id === id ? {...i, qty: i.qty - 1} : i).filter(i => i.qty > 0))

  return (
    <div className="container">
      <Navbar count={cart.reduce((s, i) => s + i.qty, 0)} />
      <h1 className="title">Menu</h1>
      {loading ? (
        <p style={{textAlign: 'center', marginTop: '50px'}}>🍣 กำลังดึงเมนูจาก Database...</p>
      ) : (
        categories.map(cat => (
          <div key={cat} className="menu-section">
            <div className="category-divider"><span>{cat}</span></div>
            <div className="menu-list">
              {foods.filter(f => f.category === cat).map(f => (
                <FoodCard key={f.id} food={f} item={cart.find(i => i.id === f.id)} add={add} inc={inc} dec={dec} />
              ))}
            </div>
          </div>
        ))
      )}
      <button className="btn btn-sticky" onClick={() => router.push("/cart")}>
        View Cart ({cart.reduce((s, i) => s + i.qty, 0)})
      </button>
    </div>
  )
}