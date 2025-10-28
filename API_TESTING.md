# API Testing Guide

This guide provides sample API requests for testing the Interview Preparation Platform.

## Base URL
```
http://localhost:8080/api
```

## Authentication Endpoints

### Register User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "testuser",
  "email": "test@example.com"
}
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "testuser",
  "email": "test@example.com"
}
```

## Subject Endpoints

### Get All Subjects
```bash
curl -X GET http://localhost:8080/api/subjects
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Python",
    "description": "Python programming language interview questions",
    "iconUrl": "🐍",
    "topics": []
  },
  ...
]
```

### Get Subject by ID
```bash
curl -X GET http://localhost:8080/api/subjects/1
```

### Create Subject (Admin Only)
```bash
curl -X POST http://localhost:8080/api/subjects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "JavaScript",
    "description": "JavaScript interview questions",
    "iconUrl": "📜"
  }'
```

### Update Subject (Admin Only)
```bash
curl -X PUT http://localhost:8080/api/subjects/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Python",
    "description": "Updated description",
    "iconUrl": "🐍"
  }'
```

### Delete Subject (Admin Only)
```bash
curl -X DELETE http://localhost:8080/api/subjects/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Topic Endpoints

### Get Topics by Subject ID
```bash
curl -X GET http://localhost:8080/api/topics/subject/1
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Python Basics",
    "description": "Fundamental Python concepts",
    "questions": []
  },
  ...
]
```

### Get Topic by ID
```bash
curl -X GET http://localhost:8080/api/topics/1
```

### Create Topic (Admin Only)
```bash
curl -X POST "http://localhost:8080/api/topics?subjectId=1" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Advanced Python",
    "description": "Advanced Python concepts"
  }'
```

### Update Topic (Admin Only)
```bash
curl -X PUT http://localhost:8080/api/topics/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Python Basics",
    "description": "Updated description"
  }'
```

### Delete Topic (Admin Only)
```bash
curl -X DELETE http://localhost:8080/api/topics/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Question Endpoints

### Get All Questions
```bash
curl -X GET http://localhost:8080/api/questions
```

### Get Questions by Topic ID
```bash
curl -X GET http://localhost:8080/api/questions/topic/1
```

**Response:**
```json
[
  {
    "id": 1,
    "questionText": "What is Python?",
    "answer": "Python is a high-level, interpreted...",
    "codeExample": null,
    "difficulty": "EASY",
    "createdAt": "2024-01-01T00:00:00",
    "updatedAt": "2024-01-01T00:00:00"
  },
  ...
]
```

### Get Question by ID
```bash
curl -X GET http://localhost:8080/api/questions/1
```

### Create Question (Admin Only)
```bash
curl -X POST http://localhost:8080/api/questions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "questionText": "What are Python decorators?",
    "answer": "Decorators are a way to modify functions...",
    "codeExample": "@decorator\ndef function():\n    pass",
    "difficulty": "MEDIUM",
    "topicId": 1
  }'
```

### Update Question (Admin Only)
```bash
curl -X PUT http://localhost:8080/api/questions/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "questionText": "Updated question?",
    "answer": "Updated answer",
    "codeExample": "# Updated code",
    "difficulty": "HARD",
    "topicId": 1
  }'
```

### Delete Question (Admin Only)
```bash
curl -X DELETE http://localhost:8080/api/questions/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Chatbot Endpoint

### Send Message to Chatbot
```bash
curl -X POST http://localhost:8080/api/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is polymorphism in Python?",
    "subject": "Python"
  }'
```

**Response:**
```json
{
  "response": "Polymorphism in Python is the ability of different objects to respond to the same method call in different ways..."
}
```

### Send Message without Subject Filter
```bash
curl -X POST http://localhost:8080/api/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Explain REST API",
    "subject": ""
  }'
```

## Testing with Postman

1. Import the following as a Postman Collection
2. Set `{{baseUrl}}` variable to `http://localhost:8080/api`
3. Set `{{token}}` variable after login/register

### Environment Variables
```json
{
  "baseUrl": "http://localhost:8080/api",
  "token": "your_jwt_token_here"
}
```

## Testing Workflow

1. **Register a new user**
   - Use the register endpoint
   - Save the returned token

2. **Login**
   - Use the login endpoint
   - Verify token is returned

3. **Browse subjects**
   - Get all subjects
   - Get specific subject by ID

4. **Browse topics**
   - Get topics for a subject
   - Get specific topic by ID

5. **Browse questions**
   - Get questions for a topic
   - Get specific question by ID

6. **Test chatbot**
   - Send various questions
   - Test with and without subject filter

7. **Admin operations** (requires admin role)
   - Create new subject
   - Create new topic
   - Create new question
   - Update existing items
   - Delete items

## Error Responses

### 400 Bad Request
```json
{
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "error": "Access denied"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Notes

- All endpoints except `/auth/*` require authentication
- Admin endpoints require the user to have ADMIN role
- JWT tokens expire after 24 hours (configurable)
- All timestamps are in ISO 8601 format
- Difficulty levels: EASY, MEDIUM, HARD

