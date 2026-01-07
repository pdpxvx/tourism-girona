import React from 'react';
import './Gallery.css';

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <h2 className="section-title">Girona Gallery</h2>
        <p className="section-subtitle">
          Discover the beauty of our city through this edited image
        </p>
        <div className="gallery-grid">
          <div className="gallery-item">
            <img 
              src="/media/edited.jpg" 
              alt="Girona edited"
              className="gallery-image"
            />
            <div className="gallery-overlay">
              <p>Beautiful Girona</p>
            </div>
          </div>
        </div>
        <div className="gallery-note">
          <p>
            <strong>Note:</strong> This image has been edited with noise filter, 
            saturation adjustment and a brief text overlay to highlight the beauty of Girona.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Gallery;

