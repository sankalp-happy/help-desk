import { useState } from 'react'

function CampusMap() {
  const [selectedLocation, setSelectedLocation] = useState(null)

  const locations = [
    { id: 1, name: 'Main Auditorium', description: 'Keynote speeches and major events', position: { top: '30%', left: '50%' } },
    { id: 2, name: 'Admin Block', description: 'Registration and helpdesk', position: { top: '20%', left: '30%' } },
    { id: 3, name: 'Workshop Halls', description: 'Technical workshops', position: { top: '50%', left: '40%' } },
    { id: 4, name: 'Competition Arena', description: 'Hackathons and competitions', position: { top: '60%', left: '60%' } },
    { id: 5, name: 'Food Court', description: 'Cafeteria and food stalls', position: { top: '70%', left: '30%' } },
    { id: 6, name: 'Main Gate', description: 'Entry point and first aid', position: { top: '80%', left: '50%' } },
    { id: 7, name: 'Exhibition Area', description: 'Project exhibitions', position: { top: '40%', left: '70%' } },
    { id: 8, name: 'Parking Area', description: 'Vehicle parking', position: { top: '85%', left: '20%' } },
  ]

  return (
    <section className="campus-map-section" aria-labelledby="map-heading">
      <div className="container">
        <h2 id="map-heading">Campus Map</h2>
        <p className="map-description">
          Interactive campus map showing key locations for Tech-Habba. 
          Click on any location marker to see details.
        </p>

        <div className="map-container">
          <div className="map-canvas" role="img" aria-label="Interactive campus map with clickable location markers">
            {locations.map(location => (
              <button
                key={location.id}
                className={`map-marker ${selectedLocation?.id === location.id ? 'selected' : ''}`}
                style={{ top: location.position.top, left: location.position.left }}
                onClick={() => setSelectedLocation(location)}
                aria-label={`${location.name}: ${location.description}`}
              >
                <span className="marker-icon" aria-hidden="true">📍</span>
                <span className="marker-label">{location.id}</span>
              </button>
            ))}
          </div>

          {selectedLocation && (
            <div className="location-details" role="region" aria-live="polite">
              <h3>{selectedLocation.name}</h3>
              <p>{selectedLocation.description}</p>
              <button 
                onClick={() => setSelectedLocation(null)}
                className="close-button"
                aria-label="Close location details"
              >
                Close
              </button>
            </div>
          )}

          <div className="map-legend">
            <h3>Locations</h3>
            <ul>
              {locations.map(location => (
                <li key={location.id}>
                  <button 
                    onClick={() => setSelectedLocation(location)}
                    className="legend-item"
                  >
                    <span className="legend-number">{location.id}</span>
                    <span className="legend-name">{location.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CampusMap
