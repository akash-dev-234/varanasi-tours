import React from 'react';
import './Fleet.css';

const Fleet: React.FC = () => {
  const vehicles = [
    {
      id: 1,
      name: "Premium Sedan",
      image: "https://images.unsplash.com/photo-1549399736-da4aa9f4c8b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      capacity: "4 passengers",
      features: ["AC", "Comfortable seating", "GPS navigation", "Professional driver"],
      ideal: "Couples & small families"
    },
    {
      id: 2,
      name: "Luxury SUV",
      image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      capacity: "6-7 passengers",
      features: ["Premium AC", "Spacious interior", "Entertainment system", "Extra luggage space"],
      ideal: "Families & groups"
    },
    {
      id: 3,
      name: "Tempo Traveller",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      capacity: "9-12 passengers",
      features: ["Push-back seats", "Music system", "First aid kit", "Experienced driver"],
      ideal: "Large groups"
    },
    {
      id: 4,
      name: "Mini Bus",
      image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      capacity: "15-20 passengers",
      features: ["Comfortable seating", "Climate control", "PA system", "Professional service"],
      ideal: "Corporate groups"
    }
  ];

  const services = [
    {
      icon: "🚗",
      title: "Airport/Station Pickup",
      description: "Convenient pickup and drop services"
    },
    {
      icon: "🗺️",
      title: "Local Sightseeing",
      description: "Explore all major attractions comfortably"
    },
    {
      icon: "🚌",
      title: "Outstation Tours",
      description: "Extended trips to nearby destinations"
    },
    {
      icon: "⏰",
      title: "24/7 Availability",
      description: "Round-the-clock service availability"
    }
  ];

  return (
    <section className="fleet" id="fleet">
      <div className="container">
        <div className="section-header">
          <h2>Our Premium Fleet</h2>
          <p>Travel in comfort with our well-maintained vehicles and professional drivers</p>
        </div>
        
        <div className="vehicles-grid">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="vehicle-card">
              <div className="vehicle-image">
                <img src={vehicle.image} alt={vehicle.name} />
                <div className="capacity-badge">{vehicle.capacity}</div>
              </div>
              <div className="vehicle-content">
                <h3>{vehicle.name}</h3>
                <p className="ideal-for">Ideal for: {vehicle.ideal}</p>
                <div className="features">
                  <h4>Features:</h4>
                  <ul>
                    {vehicle.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <button className="select-vehicle-btn">Select Vehicle</button>
              </div>
            </div>
          ))}
        </div>

        <div className="services-section">
          <h3>Transportation Services</h3>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-item">
                <div className="service-icon">{service.icon}</div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="fleet-features">
          <div className="feature-highlight">
            <h3>Why Choose Our Fleet?</h3>
            <div className="highlight-grid">
              <div className="highlight-item">
                <span className="highlight-icon">✅</span>
                <span>All vehicles are sanitized and well-maintained</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">✅</span>
                <span>Experienced and licensed drivers</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">✅</span>
                <span>GPS tracking for safety and navigation</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">✅</span>
                <span>Comprehensive insurance coverage</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;