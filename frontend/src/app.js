import React, { useState } from 'react';
import './App.css';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skills: '',
    interests: '',
    experienceLevel: 'Beginner'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/api/recommendations/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setRecommendations(data.recommendations);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to server: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Intelligent Career Recommendation System</h1>
        <p>Discover your ideal career path based on your skills and interests</p>
      </header>

      <main className="main">
        <div className="form-container">
          <h2>Find Your Perfect Career Path</h2>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>
            
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>
            
            <div className="form-group">
              <label>Skills (comma-separated):</label>
              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="e.g., Python, JavaScript, Data Analysis, Machine Learning"
                rows="3"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Interests (comma-separated):</label>
              <textarea
                name="interests"
                value={formData.interests}
                onChange={handleChange}
                placeholder="e.g., Web Development, Data Science, AI, UX Design"
                rows="3"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Experience Level:</label>
              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
              >
                <option value="Beginner">Beginner (0-2 years)</option>
                <option value="Intermediate">Intermediate (2-5 years)</option>
                <option value="Advanced">Advanced (5+ years)</option>
              </select>
            </div>
            
            <button type="submit" disabled={loading}>
              {loading ? 'Finding Recommendations...' : 'Get Career Recommendations'}
            </button>
          </form>
        </div>

        {recommendations.length > 0 && (
          <div className="results-container">
            <h2>Your Career Recommendations</h2>
            <div className="results-grid">
              {recommendations.map((career, index) => (
                <div key={index} className="career-card">
                  <div className="card-header">
                    <h3>{career.title}</h3>
                    <div className="match-score">{career.match_score}% Match</div>
                  </div>
                  
                  <div className="card-body">
                    <p className="description">{career.description}</p>
                    
                    <div className="details">
                      <div className="detail-item">
                        <strong>Category:</strong> {career.category}
                      </div>
                      <div className="detail-item">
                        <strong>Salary Range:</strong> {career.salary_range}
                      </div>
                      <div className="detail-item">
                        <strong>Demand:</strong> 
                        <span className={`demand-level ${career.demand_level.toLowerCase()}`}>
                          {career.demand_level}
                        </span>
                      </div>
                    </div>
                    
                    <div className="skills-section">
                      <div className="skills-group">
                        <strong>Required Skills:</strong>
                        <div className="skills-list">
                          {career.required_skills.split(',').map((skill, idx) => (
                            <span key={idx} className="skill-tag">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="skills-group">
                        <strong>Recommended Skills:</strong>
                        <div className="skills-list">
                          {career.recommended_skills.split(',').map((skill, idx) => (
                            <span key={idx} className="skill-tag">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Career Recommendation System &copy; 2023</p>
      </footer>
    </div>
  );
}

export default App;