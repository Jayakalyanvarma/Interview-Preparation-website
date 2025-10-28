import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { subjectAPI, topicAPI, questionAPI, adminAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './TopicPage.css';

const TopicPage = () => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [subject, setSubject] = useState(null);
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteMessage, setDeleteMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchData();
  }, [subjectId]);

  const fetchData = async () => {
    try {
      const [subjectRes, topicsRes] = await Promise.all([
        subjectAPI.getById(subjectId),
        topicAPI.getBySubjectId(subjectId),
      ]);
      setSubject(subjectRes.data);
      setTopics(topicsRes.data);
      
      if (topicsRes.data.length > 0) {
        handleTopicClick(topicsRes.data[0].id);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTopicClick = async (topicId) => {
    try {
      const topic = topics.find(t => t.id === topicId);
      setSelectedTopic(topic);
      const response = await questionAPI.getByTopicId(topicId);
      setQuestions(response.data);
      setExpandedQuestion(null);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };

  const toggleQuestion = (questionId) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  const handleDeleteQuestion = async (questionId, e) => {
    e.stopPropagation(); // Prevent expanding the question when clicking delete

    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    try {
      await adminAPI.deleteQuestion(questionId);
      setDeleteMessage({ type: 'success', text: 'Question deleted successfully!' });

      // Refresh questions list
      const response = await questionAPI.getByTopicId(selectedTopic.id);
      setQuestions(response.data);

      // Clear message after 3 seconds
      setTimeout(() => setDeleteMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error deleting question:', error);
      setDeleteMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to delete question. Please try again.'
      });
      setTimeout(() => setDeleteMessage({ type: '', text: '' }), 3000);
    }
  };

  const isAdmin = () => {
    return user && user.roles && user.roles.includes('ADMIN');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="topic-page-container">
      <div className="topic-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        <h1>{subject?.name}</h1>
        <p>{subject?.description}</p>
      </div>

      <div className="topic-content">
        <div className="topics-sidebar">
          <h2>Topics</h2>
          <div className="topics-list">
            {topics.map((topic) => (
              <div
                key={topic.id}
                className={`topic-item ${selectedTopic?.id === topic.id ? 'active' : ''}`}
                onClick={() => handleTopicClick(topic.id)}
              >
                <h3>{topic.name}</h3>
                <p>{topic.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="questions-section">
          {selectedTopic && (
            <>
              <h2>{selectedTopic.name}</h2>

              {deleteMessage.text && (
                <div className={`message ${deleteMessage.type}`}>
                  {deleteMessage.text}
                </div>
              )}

              <div className="questions-list">
                {questions.length === 0 ? (
                  <p className="no-questions">No questions available for this topic.</p>
                ) : (
                  questions.map((question) => (
                    <div key={question.id} className="question-card">
                      <div
                        className="question-header"
                        onClick={() => toggleQuestion(question.id)}
                      >
                        <h3>{question.questionText}</h3>
                        <div className="question-header-actions">
                          <span className={`difficulty ${question.difficulty.toLowerCase()}`}>
                            {question.difficulty}
                          </span>
                          {isAdmin() && (
                            <button
                              className="delete-button"
                              onClick={(e) => handleDeleteQuestion(question.id, e)}
                              title="Delete question"
                            >
                              🗑️ Delete
                            </button>
                          )}
                          <span className="expand-icon">
                            {expandedQuestion === question.id ? '−' : '+'}
                          </span>
                        </div>
                      </div>
                      {expandedQuestion === question.id && (
                        <div className="question-answer">
                          <h4>Answer:</h4>
                          <p>{question.answer}</p>
                          {question.codeExample && (
                            <div className="code-example">
                              <h4>Code Example:</h4>
                              <pre><code>{question.codeExample}</code></pre>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopicPage;

