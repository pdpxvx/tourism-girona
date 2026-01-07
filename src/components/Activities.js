import React from 'react';
import './Activities.css';

function Activities({ activities, selectedActivities, onToggleActivity }) {
  return (
    <section id="activities" className="activities">
      <div className="activities-container">
        <h2 className="section-title">Tourist Activities</h2>
        <p className="section-subtitle">
          Discover the best experiences that Girona has to offer
        </p>
        <div className="activities-grid">
          {activities.map((activity) => (
            <div 
              key={activity.id} 
              className={`activity-card ${selectedActivities.includes(activity.id) ? 'selected' : ''}`}
              onClick={() => onToggleActivity(activity.id)}
            >
              <div className="activity-image-container">
                <img 
                  src={activity.image} 
                  alt={activity.name}
                  className="activity-image"
                />
                {selectedActivities.includes(activity.id) && (
                  <div className="selected-badge">✓ Selected</div>
                )}
              </div>
              <div className="activity-content">
                <h3 className="activity-name">{activity.name}</h3>
                <p className="activity-description">{activity.description}</p>
                <div className="activity-footer">
                  <span className="activity-price">{activity.price}</span>
                  <span className="activity-duration">⏱ {activity.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Activities;

