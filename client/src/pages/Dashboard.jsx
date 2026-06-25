import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import QRCard from '../components/QRCard';

export default function Dashboard() {
  const { user } = useAuth();
  const [recentQRs, setRecentQRs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/qrcodes')
      .then((res) => setRecentQRs(res.data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/qrcodes/${id}`);
    setRecentQRs((prev) => prev.filter((qr) => qr._id !== id));
  };

  return (
    <div className="page">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
      </div>
      <div className="dashboard-actions">
        <Link to="/generate" className="btn btn-primary" style={{ width: 'auto' }}>Generate</Link>
        <Link to="/history" className="btn btn-secondary">History</Link>
      </div>
      {!loading && recentQRs.length > 0 && (
        <div className="dashboard-section">
          <h3>Recent</h3>
          <div className="qr-grid">
            {recentQRs.map((qr) => (
              <QRCard key={qr._id} qr={qr} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
