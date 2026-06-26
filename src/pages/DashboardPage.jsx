import { useEffect, useState } from 'react'
import { getMediaItems } from '../api/media'
import '../styles/DashboardPage.css'

function DashboardPage() {
  const [items, setItems] = useState([])

  useEffect(() => {
    getMediaItems().then(data => setItems(data))
  }, [])

    return (
    <div className="dashboard">
        <h1 className="dashboard-title">My Media</h1>
        <div className="media-list">
        {items.map(item => (
            <div key={item.id} className="media-card">
  <div className="media-card-header">
    <span className="media-type">{item.media_type}</span>
    <span className="media-status">{item.status}</span>
  </div>
  <p className="media-title">{item.title}</p>
  {item.rating > 0 && <p className="media-rating">★ {item.rating}</p>}
  {item.tags.length > 0 && (
    <div className="media-tags">
      {item.tags.map(tag => (
        <span key={tag.id} className="tag">{tag.name}</span>
      ))}
    </div>
  )}
</div>
        ))}
        </div>
    </div>
    )
}

export default DashboardPage