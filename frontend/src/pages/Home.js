import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subjectAPI, adminAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();
  const { user } = useAuth();

  const isAdmin = user && user.roles && user.roles.includes('ADMIN');

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await subjectAPI.getAll();
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubjectClick = (subjectId) => {
    navigate(`/subject/${subjectId}`);
  };

  const handleDeleteSubject = async (e, subjectId, subjectName) => {
    e.stopPropagation(); // Prevent card click event

    const confirmDelete = window.confirm(
      `Are you sure you want to delete the subject "${subjectName}"?\n\nThis will also delete all topics and questions under this subject!`
    );

    if (!confirmDelete) return;

    try {
      await adminAPI.deleteSubject(subjectId);
      setMessage({ type: 'success', text: 'Subject deleted successfully!' });

      // Refresh subjects list
      fetchSubjects();

      // Clear message after 3 seconds
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error deleting subject:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to delete subject. Please try again.'
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Interview Preparation Platform</h1>
        <p>Master your technical interviews with comprehensive questions and answers</p>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="subjects-section">
        <h2>Choose Your Subject</h2>
        <div className="subjects-grid">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="subject-card"
              onClick={() => handleSubjectClick(subject.id)}
            >
              {isAdmin && (
                <button
                  className="delete-subject-btn"
                  onClick={(e) => handleDeleteSubject(e, subject.id, subject.name)}
                  title="Delete Subject"
                >
                  🗑️
                </button>
              )}
              <div className="subject-icon">{subject.iconUrl}</div>
              <h3>{subject.name}</h3>
              <p>{subject.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="features-section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📚 Comprehensive Questions</h3>
            <p>Access hundreds of interview questions across multiple topics</p>
          </div>
          <div className="feature-card">
            <h3>💡 Detailed Answers</h3>
            <p>Get in-depth explanations and code examples</p>
          </div>
          <div className="feature-card">
            <h3>🤖 AI Chatbot</h3>
            <p>Ask questions and get instant answers powered by Gemini AI</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

