import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Activities from './components/Activities';
import Cart from './components/Cart';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { activities } from './data/activities';

function App() {
  const [selectedActivities, setSelectedActivities] = useState([]);

  const handleToggleActivity = (activityId) => {
    setSelectedActivities(prev => {
      if (prev.includes(activityId)) {
        return prev.filter(id => id !== activityId);
      } else {
        return [...prev, activityId];
      }
    });
  };

  const handleRemoveActivity = (activityId) => {
    setSelectedActivities(prev => prev.filter(id => id !== activityId));
  };

  const handleClearCart = () => {
    setSelectedActivities([]);
  };

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Hero />
        <Activities 
          activities={activities}
          selectedActivities={selectedActivities}
          onToggleActivity={handleToggleActivity}
        />
        <Gallery />
      </main>
      <Cart 
        selectedActivities={selectedActivities}
        activities={activities}
        onRemoveActivity={handleRemoveActivity}
        onClearCart={handleClearCart}
      />
      <Footer />
    </div>
  );
}

export default App;
