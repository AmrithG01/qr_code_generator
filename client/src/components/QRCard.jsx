export default function QRCard({ qr, onDelete }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qr.qrDataUrl;
    link.download = `${qr.label || 'qrcode'}.png`;
    link.click();
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="qr-card">
      <img src={qr.qrDataUrl} alt="QR" />
      <div className="qr-card-info">
        <div className="qr-card-label">{qr.label || qr.content}</div>
        <div className="qr-card-meta">
          <span className="qr-card-type">{qr.type}</span>
          <span className="qr-card-date">{formatDate(qr.createdAt)}</span>
        </div>
      </div>
      <div className="qr-card-actions">
        <button className="btn btn-secondary btn-sm" onClick={handleDownload}>
          Download
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(qr._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
