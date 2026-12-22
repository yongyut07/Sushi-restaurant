"use client"

export default function CartItem({ item, inc, dec }) {
  const lineTotal = item.price * item.qty;

  return (
    <div className="card" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '18px 20px',
      marginBottom: '12px',
      backgroundColor: '#1a1a1a',
      borderRadius: '16px',
      border: '1px solid #222'
    }}>
      
      <div style={{ textAlign: 'left' }}>
        <div style={{ 
          fontWeight: '600', 
          fontSize: '17px', 
          color: '#fff',
          marginBottom: '4px' 
        }}>
          {item.name}
        </div>
        
        {/* ✅ ปรับปรุงส่วนตัวเลขให้ดูดีขึ้น */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span style={{ color: '#666', fontSize: '14px' }}>
            {item.price.toLocaleString()}฿
          </span>
          <span style={{ color: '#444', fontSize: '12px' }}>×</span>
          <span style={{ color: '#666', fontSize: '14px' }}>
            {item.qty}
          </span>
          <span style={{ color: '#444', fontSize: '14px', margin: '0 2px' }}>=</span>
          <span style={{ 
            color: '#22c55e', 
            fontSize: '16px', 
            fontWeight: '700',
            letterSpacing: '0.5px'
          }}>
            {lineTotal.toLocaleString()}฿
          </span>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#262626', borderRadius: '10px', padding: '4px' }}>
        <button 
          onClick={() => dec(item.id)} 
          style={{ 
            width: '32px', height: '32px', border: 'none', background: 'none', 
            color: '#fff', cursor: 'pointer', fontSize: '18px' 
          }}
        >
          −
        </button>
        <span style={{ color: '#fff', fontWeight: 'bold', minWidth: '24px', textAlign: 'center' }}>
          {item.qty}
        </span>
        <button 
          onClick={() => inc(item.id)} 
          style={{ 
            width: '32px', height: '32px', border: 'none', background: 'none', 
            color: '#fff', cursor: 'pointer', fontSize: '18px' 
          }}
        >
          +
        </button>
      </div>

    </div>
  );
}