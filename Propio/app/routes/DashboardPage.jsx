import React, { useState, useEffect } from 'react';
import { useAuthContext } from '../contexts/AuthContext';
import "../styles/base.css";

function DashboardPage() {
  const { token } = useAuthContext();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/api/dashboard/summary', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(res => res.json())
    .then(data => {
      setSummary(data);
      setLoading(false);
    })
    .catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [token]);

  if (loading) return <div style={{padding: '50px', textAlign: 'center'}}>Cargando analíticas...</div>;

  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '30px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <h1 style={{ color: '#073B74' }}>Dashboard de Analíticas</h1>
        <p style={{ color: '#666' }}>Resumen en tiempo real del estado de Mercapleno.</p>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderTop: '5px solid #073B74' }}>
          <h3 style={{ margin: '0', color: '#666', fontSize: '14px', textTransform: 'uppercase' }}>Ingresos Totales</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0', color: '#28A745' }}>${summary?.revenue?.toLocaleString() || 0}</p>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderTop: '5px solid #F9B300' }}>
          <h3 style={{ margin: '0', color: '#666', fontSize: '14px', textTransform: 'uppercase' }}>Ventas Realizadas</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0', color: '#073B74' }}>{summary?.salesCount || 0}</p>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', borderTop: '5px solid #D9534F' }}>
          <h3 style={{ margin: '0', color: '#666', fontSize: '14px', textTransform: 'uppercase' }}>Stock Bajo (Alerta)</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0', color: '#D9534F' }}>{summary?.lowStockProducts || 0}</p>
        </div>
      </section>

      <section style={{ marginTop: '40px', backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#073B74', marginBottom: '20px' }}>Top 5 Productos más Vendidos</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '10px' }}>ID Producto</th>
              <th style={{ padding: '10px' }}>Cantidad Vendida</th>
            </tr>
          </thead>
          <tbody>
            {summary?.topProducts?.map((p, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{p.id_productos}</td>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>{p._sum.cantidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default DashboardPage;
