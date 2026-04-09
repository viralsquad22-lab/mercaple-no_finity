import React, { useState, useEffect } from 'react';
import { useAuthContext } from '../contexts/AuthContext';
import "../styles/base.css";

function AuditPage() {
  const { token } = useAuthContext();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/api/audit/logs', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      setLogs(data);
      setLoading(false);
    });
  }, [token]);

  if (loading) return <div style={{padding: '50px', textAlign: 'center'}}>Cargando registros de auditoría...</div>;

  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#073B74' }}>Auditoría de Acciones</h1>
        <p>Historial completo de cambios realizados por los administradores.</p>
      </header>

      <section style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#073B74', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '15px' }}>Fecha y Hora</th>
              <th style={{ padding: '15px' }}>Acción</th>
              <th style={{ padding: '15px' }}>Módulo</th>
              <th style={{ padding: '15px' }}>Detalles</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} style={{ borderBottom: '1px solid #eee', fontSize: '14px' }}>
                <td style={{ padding: '15px', color: '#666' }}>{new Date(log.timestamp).toLocaleString()}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ 
                    fontWeight: 'bold', 
                    color: log.action === 'ELIMINAR' ? '#D9534F' : log.action === 'CREAR' ? '#28A745' : '#F9B300' 
                  }}>
                    {log.action}
                  </span>
                </td>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{log.target}</td>
                <td style={{ padding: '15px', fontStyle: 'italic' }}>{log.details || 'Sin detalles'}</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#999' }}>No hay registros de auditoría todavía.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default AuditPage;
