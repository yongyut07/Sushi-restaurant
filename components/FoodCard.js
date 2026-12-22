export default function FoodCard({ food, item, add, inc, dec }) {
  return (
    <div className="card food-card">
      {/* 🖼️ ส่วนแสดงรูปภาพอาหาร */}
      <div className="food-img-container">
        <img src={food.image} alt={food.name} className="food-img" />
      </div>

      {/* 📝 ส่วนข้อมูลอาหาร (ชื่อ + ราคา) */}
      <div className="food-info">
        <h3 className="food-name">{food.name}</h3>
        <p className="food-price">{food.price}฿</p>
      </div>

      {/* 🛒 ส่วนปุ่มกด (อิง Logic เดิมที่คุณส่งมา) */}
      <div className="food-action">
        {!item ? (
          <button className="add-btn" onClick={() => add(food)}>
            เพิ่ม
          </button>
        ) : (
          <div className="stepper">
            <button className="step-btn" onClick={() => dec(food.id)}>-</button>
            <span className="qty-num">{item.qty}</span>
            <button className="step-btn" onClick={() => inc(food.id)}>+</button>
          </div>
        )}
      </div>
    </div>
  )

  
}