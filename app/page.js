"use client"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      
      <img 
        src="logo-name.png" 
        
        style={{ width: '400px', height: 'auto', marginBottom: '30px' }} 
      />

     

      <button className="btn" onClick={() => router.push("/menu")} style={{ width: '200px' }}>
        เริ่มสั่งอาหาร
      </button>
      
    </div>
  )
}