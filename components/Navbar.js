import Link from "next/link";



export default function Navbar({ count }) {

  return (

    <nav className="navbar">

      {/* ส่วนโลโก้ทางซ้าย (เอาคำว่า Menu ออกแล้ว) */}

      <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>

        <img 

         src="logo-name.png" 

          alt="Sushi Logo" 

          style={{ width: '80px', height: 'auto' }} 

        />

      </Link>

      

      {/* ส่วนตะกร้าสินค้าทางขวา */}

      <div className="nav-cart">

        <span>🛒 {count}</span>

      </div>

    </nav>

  );

}