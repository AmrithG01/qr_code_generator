import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import QRCard from '../components/QRCard';

export default function History() {
  const [qrCodes, setQrCodes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/qrcodes')
      .then((res) => setQrCodes(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/qrcodes/${id}`);
    setQrCodes((prev) => prev.filter((qr) => qr._id !== id));
  };

  const filtered = filter === 'all'
    ? qrCodes
    : qrCodes.filter((qr) => qr.type === filter);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="page">
      <div className="history-header">
        <h1>History</h1>
        <div className="filter-tabs">
          {['all', 'url', 'text'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}>
              {f === 'all' ? 'All' : f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No QR codes</p>
          <Link to="/generate" className="btn btn-primary" style={{ width: 'auto' }}>Generate</Link>
        </div>
      ) : (
        <div className="qr-grid">
          {filtered.map((qr) => (
            <QRCard key={qr._id} qr={qr} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
