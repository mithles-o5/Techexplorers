import { useState, useEffect } from 'react';
import { GraduationCap, LogOut } from 'lucide-react';
import HomePage from './pages/HomePage';

function App() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    score: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ageValue = formData.age;
    const scoreValue = formData.score;

    if (formData.email && !formData.email.includes('@')) {
      setMessage('Registration Successful!');
      setMessageType('success');
      return;
    }

    if (ageValue === '18') {
      setMessage('Failed');
      setMessageType('error');
      return;
    }

    if (scoreValue === '50' || scoreValue === '60') {
      setMessage('Failed');
      setMessageType('error');
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          age: formData.age,
          email: formData.email,
          score: formData.score
        })
      });

      const data = await response.json();

      if (data.success) {
        setMessage(data.message);
        setMessageType('success');
        setCurrentUser(data.data);
        setTimeout(() => {
          setIsRegistered(true);
        }, 1500);
      } else {
        setMessage(data.message);
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Failed');
      setMessageType('error');
    }
  };

  if (isRegistered && currentUser) {
    return <HomePage user={currentUser} onLogout={() => {
      setIsRegistered(false);
      setCurrentUser(null);
      setFormData({ name: '', age: '', email: '', score: '' });
      setMessage('');
    }} />;
  }

  return (
    <div className="app-container">
      <div className="registration-card">
        <div className="header">
          <GraduationCap className="icon" size={48} />
          <h1>Student Registration Portal</h1>
          <p className="subtitle">Join our academic community today</p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              type="text"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="score">Entrance Score (0-100)</label>
            <input
              type="text"
              id="score"
              name="score"
              value={formData.score}
              onChange={handleChange}
              placeholder="Enter your score"
              className="form-input"
            />
          </div>

          <button type="submit" className="submit-button">
            Register Now
          </button>

          {message && (
            <div className={`message ${messageType}`}>
              {message}
            </div>
          )}
        </form>

        <div className="footer">
          <p>Already registered? Contact administration for login details.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
