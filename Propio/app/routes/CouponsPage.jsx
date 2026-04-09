import React, { useState, useEffect } from 'react';
import { useAuthContext } from '../contexts/AuthContext';
import "../styles/base.css";

function CouponsPage() {
  const { token } = useAuthContext();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCoupon, setNewCoupon] = useState({ code: '', discount_percentage: 0, expiration_date: '' });

  useEffect(() => {
    fetchCoupons();
  }, [token]);

  const fetchCoupons = () => {
    fetch('http://localhost:4000/api/coupons', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      setCoupons(data);
      setLoading(false);
    });
  };

  const handleCreate = (e) => {
    e.preventDefault();
    fetch('http://localhost:4000/api/coupons', {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newCoupon)
    })
    .then(() => {
      fetchCoupons();
      setNewCoupon({ code: '', discount_percentage: 0, expiration_date: '' });
    });
  };

  if (loading) return <div style={{padding: '50px', textAlign: 'center'}}>Cargando cupones...</div>;

  return (
    <main style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#073B74' }}>Gestión de Cupones</h1>
        <p>Crea y administra códigos de descuento para tus clientes.</p>
      </header>

      <section style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '40px', border: '1px solid #ddd' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Crear Nuevo Cupón</h2>
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Código (Ej: VERANO20)" 
            value={newCoupon.code}
            onChange={e => setNewCoupon({...newCoupon, code: e.target.value})}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: '1' }}
            required
          />
          <input 
            type="number" 
            placeholder="% Descuento" 
            value={newCoupon.discount_percentage}
            onChange={e => setNewCoupon({...newCoupon, discount_percentage: parseInt(e.target.value)})}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', width: '120px' }}
            required
          />
          <input 
            type="date" 
            value={newCoupon.expiration_date}
            onChange={e => setNewCoupon({...newCoupon, expiration_date: e.target.value})}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <button type="submit" style={{ backgroundColor: '#28A745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }}>
            Crear Cupón
          </button>
        </form>
      </section>

      <section>
        <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Cupones Activos</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <thead>
            <tr style={{ backgroundColor: '#073B74', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Código</th>
              <th style={{ padding: '12px' }}>Descuento</th>
              <th style={{ padding: '12px' }}>Expira</th>
              <th style={{ padding: '12px' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>{c.code}</td>
                <td style={{ padding: '12px' }}>{c.discount_percentage}%</td>
                <td style={{ padding: '12px' }}>{new Date(c.expiration_date).toLocaleDateString()}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{ backgroundColor: c.active ? '#d4edda' : '#f8d7da', color: c.active ? '#155724' : '#721c24', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                    {c.active ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default CouponsPage;
