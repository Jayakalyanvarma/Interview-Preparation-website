# 📚 Full Stack Interview Preparation Website

A comprehensive interview preparation platform built with React.js, Spring Boot, PostgreSQL, and Docker. Features include subject-wise interview questions, AI-powered chatbot using Google Gemini API, and JWT authentication.

## 🎯 Features

- **Subject-wise Questions**: Organized questions for Python, SQL, Computer Networks, Operating Systems, Spring Boot, and Docker
- **Topic Navigation**: Browse questions by topics within each subject
- **Detailed Answers**: Comprehensive answers with code examples
- **AI Chatbot**: Interactive chatbot powered by Google Gemini API for instant answers
- **User Authentication**: Secure JWT-based authentication system
- **Admin CRUD**: Manage questions, topics, and subjects (admin role required)
- **Responsive Design**: Clean, mobile-friendly UI built with pure CSS
- **Dockerized**: Complete containerization with Docker Compose

## 🛠️ Tech Stack

### Frontend
- React.js (latest version)
- React Router DOM
- Axios
- Pure CSS (no frameworks)

### Backend
- Spring Boot 3.5.7
- Spring Security with JWT
- Spring Data JPA
- PostgreSQL
- WebFlux (for Gemini API integration)

### DevOps
- Docker
- Docker Compose
- Nginx (for frontend serving)

## 📋 Prerequisites

- Java 21
- Node.js 18+
- Docker and Docker Compose
- PostgreSQL (if running without Docker)
- Google Gemini API Key ([Get it here](https://makersuite.google.com/app/apikey))

## 🚀 Quick Start with Docker

### 1. Clone the Repository
```bash
git clone <repository-url>
cd demo
```

### 2. Set Up Environment Variables
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your Gemini API key
# GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Build and Run with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **PostgreSQL**: localhost:5432

### 5. Stop the Application
```bash
docker-compose down

# To remove volumes as well
docker-compose down -v
```

## 🔧 Local Development Setup

### Backend Setup

1. **Configure Database**
   ```bash
   # Create PostgreSQL database
   createdb interview_prep_db
   ```

2. **Update application.properties**
   ```properties
   # src/main/resources/application.properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/interview_prep_db
   spring.datasource.username=postgres
   spring.datasource.password=postgres
   
   # Add your Gemini API key
   gemini.api.key=YOUR_GEMINI_API_KEY_HERE
   ```

3. **Run the Backend**
   ```bash
   # Using Maven
   ./mvnw spring-boot:run
   
   # Or build and run
   ./mvnw clean package
   java -jar target/demo-0.0.1-SNAPSHOT.jar
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Update API Base URL** (if needed)
   ```javascript
   // frontend/src/services/api.js
   const API_BASE_URL = 'http://localhost:8080/api';
   ```

3. **Run the Frontend**
   ```bash
   npm start
   ```

The frontend will be available at http://localhost:3000

## 📁 Project Structure

```
demo/
├── src/main/java/com/example/demo/
│   ├── config/              # Security and app configuration
│   ├── controller/          # REST controllers
│   ├── dto/                 # Data Transfer Objects
│   ├── entity/              # JPA entities
│   ├── repository/          # JPA repositories
│   ├── security/            # JWT and security components
│   └── service/             # Business logic
├── src/main/resources/
│   ├── application.properties
│   └── data.sql             # Initial data
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/      # Reusable components
│       ├── context/         # React context (Auth)
│       ├── pages/           # Page components
│       └── services/        # API services
├── Dockerfile               # Backend Dockerfile
├── docker-compose.yml       # Docker Compose configuration
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Subjects
- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/{id}` - Get subject by ID
- `POST /api/subjects` - Create subject (Admin)
- `PUT /api/subjects/{id}` - Update subject (Admin)
- `DELETE /api/subjects/{id}` - Delete subject (Admin)

### Topics
- `GET /api/topics/subject/{subjectId}` - Get topics by subject
- `GET /api/topics/{id}` - Get topic by ID
- `POST /api/topics?subjectId={id}` - Create topic (Admin)
- `PUT /api/topics/{id}` - Update topic (Admin)
- `DELETE /api/topics/{id}` - Delete topic (Admin)

### Questions
- `GET /api/questions` - Get all questions
- `GET /api/questions/topic/{topicId}` - Get questions by topic
- `GET /api/questions/{id}` - Get question by ID
- `POST /api/questions` - Create question (Admin)
- `PUT /api/questions/{id}` - Update question (Admin)
- `DELETE /api/questions/{id}` - Delete question (Admin)

### Chatbot
- `POST /api/chatbot/chat` - Send message to chatbot

## 👤 Default Users

The application starts with sample data. You can create users through the registration page.

To create an admin user, you need to manually update the database:
```sql
-- After registering a user, update their role
UPDATE user_roles SET role = 'ADMIN' WHERE user_id = <user_id>;
```

## 🎨 Features Walkthrough

### 1. Home Page
- Displays all available subjects with icons
- Click on any subject to view topics and questions

### 2. Topic Page
- Left sidebar shows all topics for the selected subject
- Main area displays questions for the selected topic
- Click on questions to expand and view answers
- Code examples are syntax-highlighted

### 3. Chatbot Page
- AI-powered assistant using Google Gemini
- Optional subject filtering
- Real-time responses
- Chat history maintained during session

### 4. Authentication
- Register new account
- Login with existing credentials
- JWT token-based authentication
- Continue as guest option

## 🔒 Security

- Passwords are encrypted using BCrypt
- JWT tokens for stateless authentication
- CORS configured for frontend-backend communication
- Role-based access control (USER, ADMIN)

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker-compose ps

# View logs
docker-compose logs postgres
```

### Backend Not Starting
```bash
# Check backend logs
docker-compose logs backend

# Ensure database is healthy
docker-compose ps
```

### Frontend Build Issues
```bash
# Clear node modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Gemini API Issues
- Ensure your API key is valid
- Check API quota limits
- Verify the API key is set in .env file

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Google Gemini API key | Required |
| `JWT_SECRET` | Secret key for JWT | Auto-generated |
| `JWT_EXPIRATION` | Token expiration time (ms) | 86400000 (24h) |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Google Gemini API for AI capabilities
- Spring Boot team for the excellent framework
- React team for the frontend library

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Happy Learning! 🚀**

