import React from 'react';
import './Packages.css';

const Packages: React.FC = () => {
  const packages = [
    {
      id: 1,
      title: "Kashi Vishwanath & Sankat Mochan Darshan",
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Visit the most sacred temples of Varanasi with guided tours and spiritual insights",
      duration: "4-5 hours",
      highlights: ["Temple darshan", "Spiritual guidance", "Historical insights"]
    },
    {
      id: 2,
      title: "BHU Vishwanath Temple Visit",
      image: "https://images.unsplash.com/photo-1578570499281-ae9f2d39e6ee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Explore the magnificent Birla Temple at Banaras Hindu University campus",
      duration: "2-3 hours",
      highlights: ["Modern temple architecture", "University campus tour", "Cultural experience"]
    },
    {
      id: 3,
      title: "Ghat Walk Experience",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Walk along the ancient ghats and witness daily life along the sacred Ganges",
      duration: "3-4 hours",
      highlights: ["Historic ghats", "Local culture", "Photography opportunities"]
    },
    {
      id: 4,
      title: "Ganga Aarti Ceremony",
      image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Witness the mesmerizing evening Ganga Aarti at Dashashwamedh Ghat",
      duration: "2 hours",
      highlights: ["Divine ceremony", "Traditional rituals", "Spiritual experience"]
    },
    {
      id: 5,
      title: "Waterfall Visit",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Enjoy nature's beauty at nearby scenic waterfalls and natural spots",
      duration: "4-5 hours",
      highlights: ["Natural beauty", "Photography", "Peaceful environment"]
    },
    {
      id: 6,
      title: "Sarnath Stupa",
      image: "https://images.unsplash.com/photo-1582638161594-b1b7a1b3b700?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Explore the birthplace of Buddhism where Lord Buddha gave his first sermon",
      duration: "3-4 hours",
      highlights: ["Buddhist heritage", "Historical significance", "Museum visit"]
    }
  ];

  return (
    <section className="packages" id="packages">
      <div className="container">
        <div className="section-header">
          <h2>Our Premium Packages</h2>
          <p>Experience the best of Varanasi with our carefully curated tour packages</p>
        </div>
        <div className="packages-grid">
          {packages.map((pkg) => (
            <div key={pkg.id} className="package-card">
              <div className="package-image">
                <img src={pkg.image} alt={pkg.title} />
                <div className="package-overlay">
                  <span className="duration">{pkg.duration}</span>
                </div>
              </div>
              <div className="package-content">
                <h3>{pkg.title}</h3>
                <p>{pkg.description}</p>
                <div className="highlights">
                  {pkg.highlights.map((highlight, index) => (
                    <span key={index} className="highlight-tag">
                      {highlight}
                    </span>
                  ))}
                </div>
                <button className="book-btn">Add to Tour</button>
              </div>
            </div>
          ))}
        </div>
        <div className="package-note">
          <p><strong>Station/Airport Pick-up & Drop included</strong> for all packages</p>
        </div>
      </div>
    </section>
  );
};

export default Packages;