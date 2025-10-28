import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api, { adminAPI } from '../services/api';
import './AdminPage.css';

const AdminPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('question'); // 'subject', 'topic', 'question'
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');

  // Subject form data
  const [subjectFormData, setSubjectFormData] = useState({
    name: '',
    description: '',
    iconUrl: ''
  });

  // Topic form data
  const [topicFormData, setTopicFormData] = useState({
    name: '',
    description: '',
    subjectId: ''
  });

  // Question form data
  const [questionFormData, setQuestionFormData] = useState({
    questionText: '',
    answer: '',
    codeExample: '',
    difficulty: 'EASY',
    topicId: ''
  });

  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if user is admin
    if (!user || !user.roles || !user.roles.includes('ADMIN')) {
      navigate('/');
      return;
    }
    
    fetchSubjects();
  }, [user, navigate]);

  const fetchSubjects = async () => {
    try {
      const response = await api.get('/subjects');
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchTopics = async (subjectId) => {
    try {
      const response = await api.get(`/topics/subject/${subjectId}`);
      setTopics(response.data);
    } catch (error) {
      console.error('Error fetching topics:', error);
    }
  };

  const handleSubjectChange = (e) => {
    const subjectId = e.target.value;
    setSelectedSubject(subjectId);
    setSelectedTopic('');
    setQuestionFormData({ ...questionFormData, topicId: '' });
    setTopicFormData({ ...topicFormData, subjectId: subjectId });

    if (subjectId) {
      fetchTopics(subjectId);
    } else {
      setTopics([]);
    }
  };

  const handleTopicChange = (e) => {
    const topicId = e.target.value;
    setSelectedTopic(topicId);
    setQuestionFormData({ ...questionFormData, topicId: topicId });
  };

  // Subject form handlers
  const handleSubjectFormChange = (e) => {
    const { name, value } = e.target;
    setSubjectFormData({ ...subjectFormData, [name]: value });
  };

  const handleSubjectSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await adminAPI.createSubject(subjectFormData);
      setMessage({ type: 'success', text: 'Subject added successfully!' });

      // Reset form and refresh subjects
      setSubjectFormData({ name: '', description: '', iconUrl: '' });
      fetchSubjects();

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error adding subject:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to add subject. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  // Topic form handlers
  const handleTopicFormChange = (e) => {
    const { name, value } = e.target;
    setTopicFormData({ ...topicFormData, [name]: value });
  };

  const handleTopicSubmit = async (e) => {
    e.preventDefault();

    if (!topicFormData.subjectId) {
      setMessage({ type: 'error', text: 'Please select a subject' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const topicData = {
        name: topicFormData.name,
        description: topicFormData.description
      };

      await adminAPI.createTopic(topicData, topicFormData.subjectId);
      setMessage({ type: 'success', text: 'Topic added successfully!' });

      // Reset form and refresh topics
      setTopicFormData({ name: '', description: '', subjectId: selectedSubject });
      if (selectedSubject) {
        fetchTopics(selectedSubject);
      }

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error adding topic:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to add topic. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  // Question form handlers
  const handleQuestionFormChange = (e) => {
    const { name, value } = e.target;
    setQuestionFormData({ ...questionFormData, [name]: value });
  };

  const handleQuestionSubmit = async (e) => {
    e.preventDefault();

    if (!questionFormData.topicId) {
      setMessage({ type: 'error', text: 'Please select a topic' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const questionData = {
        questionText: questionFormData.questionText,
        answer: questionFormData.answer,
        codeExample: questionFormData.codeExample || null,
        difficulty: questionFormData.difficulty,
        topicId: parseInt(questionFormData.topicId)
      };

      await adminAPI.createQuestion(questionData);

      setMessage({ type: 'success', text: 'Question added successfully!' });

      // Reset form
      setQuestionFormData({
        questionText: '',
        answer: '',
        codeExample: '',
        difficulty: 'EASY',
        topicId: selectedTopic
      });

      setTimeout(() => setMessage({ type: '', text: '' }), 3000);

    } catch (error) {
      console.error('Error adding question:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to add question. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1>Admin Panel</h1>
        <p className="admin-subtitle">Manage Subjects, Topics, and Questions</p>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-btn ${activeTab === 'subject' ? 'active' : ''}`}
            onClick={() => setActiveTab('subject')}
          >
            📚 Add Subject
          </button>
          <button
            className={`tab-btn ${activeTab === 'topic' ? 'active' : ''}`}
            onClick={() => setActiveTab('topic')}
          >
            📖 Add Topic
          </button>
          <button
            className={`tab-btn ${activeTab === 'question' ? 'active' : ''}`}
            onClick={() => setActiveTab('question')}
          >
            ❓ Add Question
          </button>
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        {/* Subject Form */}
        {activeTab === 'subject' && (
          <form onSubmit={handleSubjectSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="subjectName">Subject Name *</label>
              <input
                type="text"
                id="subjectName"
                name="name"
                value={subjectFormData.name}
                onChange={handleSubjectFormChange}
                placeholder="e.g., JavaScript, React, Node.js"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subjectDescription">Description *</label>
              <textarea
                id="subjectDescription"
                name="description"
                value={subjectFormData.description}
                onChange={handleSubjectFormChange}
                placeholder="Enter subject description..."
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subjectIcon">Icon (Emoji) *</label>
              <input
                type="text"
                id="subjectIcon"
                name="iconUrl"
                value={subjectFormData.iconUrl}
                onChange={handleSubjectFormChange}
                placeholder="e.g., 📜, ⚛️, 🟢"
                maxLength="2"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Adding Subject...' : 'Add Subject'}
            </button>
          </form>
        )}

        {/* Topic Form */}
        {activeTab === 'topic' && (
          <form onSubmit={handleTopicSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="topicSubject">Subject *</label>
              <select
                id="topicSubject"
                name="subjectId"
                value={topicFormData.subjectId}
                onChange={(e) => {
                  handleTopicFormChange(e);
                  setSelectedSubject(e.target.value);
                }}
                required
              >
                <option value="">Select Subject</option>
                {subjects.map(subject => (
                  <option key={subject.id} value={subject.id}>
                    {subject.iconUrl} {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="topicName">Topic Name *</label>
              <input
                type="text"
                id="topicName"
                name="name"
                value={topicFormData.name}
                onChange={handleTopicFormChange}
                placeholder="e.g., ES6 Features, Async/Await"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="topicDescription">Description *</label>
              <textarea
                id="topicDescription"
                name="description"
                value={topicFormData.description}
                onChange={handleTopicFormChange}
                placeholder="Enter topic description..."
                rows="3"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Adding Topic...' : 'Add Topic'}
            </button>
          </form>
        )}

        {/* Question Form */}
        {activeTab === 'question' && (
          <form onSubmit={handleQuestionSubmit} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  value={selectedSubject}
                  onChange={handleSubjectChange}
                  required
                >
                  <option value="">Select Subject</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.id}>
                      {subject.iconUrl} {subject.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="topic">Topic *</label>
                <select
                  id="topic"
                  value={selectedTopic}
                  onChange={handleTopicChange}
                  required
                  disabled={!selectedSubject}
                >
                  <option value="">Select Topic</option>
                  {topics.map(topic => (
                    <option key={topic.id} value={topic.id}>
                      {topic.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="difficulty">Difficulty *</label>
                <select
                  id="difficulty"
                  name="difficulty"
                  value={questionFormData.difficulty}
                  onChange={handleQuestionFormChange}
                  required
                >
                  <option value="EASY">Easy</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HARD">Hard</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="questionText">Question *</label>
              <textarea
                id="questionText"
                name="questionText"
                value={questionFormData.questionText}
                onChange={handleQuestionFormChange}
                placeholder="Enter the interview question..."
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="answer">Answer *</label>
              <textarea
                id="answer"
                name="answer"
                value={questionFormData.answer}
                onChange={handleQuestionFormChange}
                placeholder="Enter the detailed answer..."
                rows="6"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="codeExample">Code Example (Optional)</label>
              <textarea
                id="codeExample"
                name="codeExample"
                value={questionFormData.codeExample}
                onChange={handleQuestionFormChange}
                placeholder="Enter code example if applicable..."
                rows="4"
                className="code-input"
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Adding Question...' : 'Add Question'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminPage;

