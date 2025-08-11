import React from 'react';
import './Itinerary.css';

const Itinerary: React.FC = () => {
  const itinerary = [
    {
      day: 1,
      title: "Arrival & Sacred Temples",
      activities: [
        "Airport/Station pickup and hotel check-in",
        "Kashi Vishwanath Temple darshan",
        "Sankat Mochan Temple visit",
        "Local lunch at traditional restaurant",
        "Evening Ganga Aarti at Dashashwamedh Ghat"
      ],
      highlight: "Temple Darshan & Ganga Aarti"
    },
    {
      day: 2,
      title: "Ghats & BHU Temple",
      activities: [
        "Early morning boat ride on Ganges",
        "Sunrise at Assi Ghat",
        "Breakfast at riverside café",
        "BHU Vishwanath Temple visit",
        "University campus tour",
        "Evening ghat walk and photography"
      ],
      highlight: "Sunrise Boat Ride & BHU Temple"
    },
    {
      day: 3,
      title: "Buddhism & Nature",
      activities: [
        "Full day excursion to Sarnath",
        "Dhamek Stupa and Archaeological Museum",
        "Lunch at Sarnath",
        "Waterfall visit (seasonal)",
        "Return to Varanasi",
        "Free time for shopping"
      ],
      highlight: "Sarnath Buddhist Heritage"
    },
    {
      day: 4,
      title: "Cultural Immersion",
      activities: [
        "Morning yoga session by the Ganges",
        "Old city walking tour",
        "Traditional Banarasi silk weaving demonstration",
        "Lunch with local family",
        "Evening classical music performance",
        "Final Ganga Aarti participation"
      ],
      highlight: "Cultural Experiences"
    },
    {
      day: 5,
      title: "Departure",
      activities: [
        "Leisurely breakfast",
        "Last-minute souvenir shopping",
        "Hotel checkout",
        "Airport/Station drop-off",
        "Departure with blessed memories"
      ],
      highlight: "Blessed Farewell"
    }
  ];

  return (
    <section className="itinerary" id="itinerary">
      <div className="container">
        <div className="section-header">
          <h2>5-Day Spiritual Journey</h2>
          <p>A carefully planned itinerary to experience the essence of Varanasi</p>
        </div>
        <div className="itinerary-timeline">
          {itinerary.map((day, index) => (
            <div key={day.day} className={`day-card ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="day-number">
                <span>Day {day.day}</span>
              </div>
              <div className="day-content">
                <h3>{day.title}</h3>
                <div className="highlight-badge">
                  {day.highlight}
                </div>
                <ul className="activities-list">
                  {day.activities.map((activity, actIndex) => (
                    <li key={actIndex}>{activity}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="itinerary-note">
          <h3>What's Included:</h3>
          <div className="included-grid">
            <div className="included-item">
              <span className="icon">🏨</span>
              <span>4-star accommodation</span>
            </div>
            <div className="included-item">
              <span className="icon">🍽️</span>
              <span>All meals</span>
            </div>
            <div className="included-item">
              <span className="icon">🚗</span>
              <span>Private transport</span>
            </div>
            <div className="included-item">
              <span className="icon">👨‍🏫</span>
              <span>Expert guide</span>
            </div>
            <div className="included-item">
              <span className="icon">🎫</span>
              <span>All entry tickets</span>
            </div>
            <div className="included-item">
              <span className="icon">📸</span>
              <span>Photography assistance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Itinerary;