# Admin Guide - Interview Preparation Website

## 🎯 Overview

This application now includes a complete admin panel for managing interview questions with role-based access control.

## 👥 User Roles

### 1. **USER Role**
- Can view all subjects, topics, and questions
- Can use the AI chatbot
- Cannot add/edit/delete questions

### 2. **ADMIN Role**
- All USER permissions
- Can add new questions through the Admin Panel
- Can edit existing questions (future feature)
- Can delete questions (future feature)

## 🔐 Admin Credentials

**Default Admin Account:**
- **Username:** `admin`
- **Password:** `admin123`

⚠️ **Important:** Change the admin password after first login in production!

## 📚 Default Data Loaded

The application comes pre-loaded with **38 interview questions** across 6 subjects:

### Subjects & Question Count:

1. **Python** (8 questions)
   - Python Basics (5 questions)
   - Data Structures (2 questions)
   - OOP in Python (1 question)

2. **SQL** (6 questions)
   - SQL Basics (3 questions)
   - Joins (2 questions)
   - Indexing (1 question)

3. **Computer Networks** (5 questions)
   - OSI Model (1 question)
   - TCP/IP (4 questions)
   - HTTP/HTTPS (1 question)

4. **Operating Systems** (6 questions)
   - Process Management (3 questions)
   - Memory Management (3 questions)
   - File Systems (0 questions)

5. **Spring Boot** (7 questions)
   - Spring Boot Basics (3 questions)
   - Spring Data JPA (2 questions)
   - REST APIs (1 question)

6. **Docker** (6 questions)
   - Docker Basics (4 questions)
   - Docker Compose (1 question)
   - Docker Networking (1 question)

## 🚀 How to Use the Admin Panel

### Step 1: Login as Admin

1. Start the backend: `./mvnw spring-boot:run`
2. Start the frontend: `cd frontend && npm start`
3. Navigate to: `http://localhost:3000`
4. Click **Login** in the navigation bar
5. Enter credentials:
   - Username: `admin`
   - Password: `admin123`

### Step 2: Access Admin Panel

After logging in as admin, you'll see an **"Admin Panel"** link in the navigation bar (highlighted in pink/purple gradient).

### Step 3: Add New Questions

1. Click on **"Admin Panel"** in the navbar
2. Fill out the form:
   - **Subject:** Select from dropdown (Python, SQL, CN, OS, Spring Boot, Docker)
   - **Topic:** Select from dropdown (auto-populated based on subject)
   - **Difficulty:** Choose Easy, Medium, or Hard
   - **Question:** Enter the interview question
   - **Answer:** Provide a detailed answer
   - **Code Example:** (Optional) Add code snippets if applicable

3. Click **"Add Question"** button
4. Success message will appear confirming the question was added

### Step 4: View Questions

1. Go back to **Home** page
2. Click on any subject card (e.g., Python, SQL, etc.)
3. Browse topics in the left sidebar
4. Click on a topic to see all questions
5. Click on any question to expand and view the answer

## 🎨 Frontend Features

### Home Page
- Displays 6 subject cards with icons
- Click any subject to view its topics and questions

### Topic Page
- Left sidebar: List of topics for the selected subject
- Right panel: Questions for the selected topic
- Expandable question cards showing:
  - Question text
  - Difficulty badge (color-coded)
  - Detailed answer
  - Code examples (if available)

### Admin Panel (Admin Only)
- Clean, modern form interface
- Cascading dropdowns (Subject → Topic)
- Real-time validation
- Success/Error messages
- Responsive design

### AI Chatbot
- Ask interview preparation questions
- Get AI-powered responses from Google Gemini
- Available to all logged-in users

## 🔧 Technical Implementation

### Backend (Spring Boot)

**New Components:**
- `DataInitializer.java` - Creates admin user on startup
- `AuthResponse.java` - Updated to include user roles
- `AuthService.java` - Returns roles in login/register response
- `AdminPage.js` - React component for admin panel
- `data.sql` - Pre-loaded with 38 default questions

**API Endpoints:**

**Admin Endpoints (Requires ADMIN role):**
```
POST   /api/admin/questions        - Add new question
PUT    /api/admin/questions/{id}   - Update question
DELETE /api/admin/questions/{id}   - Delete question
```

**Public Endpoints:**
```
GET    /api/subjects               - Get all subjects
GET    /api/subjects/{id}          - Get subject by ID
GET    /api/topics/subject/{id}    - Get topics by subject
GET    /api/questions/topic/{id}   - Get questions by topic
```

**Auth Endpoints:**
```
POST   /api/auth/register          - Register new user (USER role)
POST   /api/auth/login             - Login (returns JWT + roles)
```

### Frontend (React)

**New Components:**
- `AdminPage.js` - Admin panel for adding questions
- `AdminPage.css` - Styling for admin panel

**Updated Components:**
- `App.js` - Added `/admin` route
- `Navbar.js` - Shows "Admin Panel" link for admin users
- `Navbar.css` - Styling for admin link
- `AuthContext.js` - Stores and manages user roles

## 📊 Database Schema

**Tables:**
- `users` - User accounts
- `user_roles` - User role assignments (many-to-many)
- `subjects` - Interview subjects
- `topics` - Topics within subjects
- `questions` - Interview questions with answers

## 🔒 Security

- JWT-based authentication
- Role-based access control (RBAC)
- Admin endpoints protected with `@PreAuthorize("hasRole('ADMIN')")`
- Password encryption using BCrypt
- CORS enabled for frontend-backend communication

## 🎯 Next Steps

1. **Test the Application:**
   - Login as admin
   - Add a few questions
   - View them on the topic pages

2. **Create Regular Users:**
   - Register new accounts (they get USER role by default)
   - Test that they cannot access admin panel

3. **Customize:**
   - Add more default questions in `data.sql`
   - Modify subjects/topics as needed
   - Customize the UI styling

## 📝 Example: Adding a Question

**Subject:** Python  
**Topic:** Python Basics  
**Difficulty:** Easy  
**Question:** What is a Python variable?  
**Answer:** A variable in Python is a named location used to store data in memory. Variables don't need explicit declaration and can hold different types of data.  
**Code Example:**
```python
name = "John"
age = 25
is_student = True
```

## 🐛 Troubleshooting

**Issue:** Admin Panel link not showing
- **Solution:** Make sure you're logged in as admin user

**Issue:** Cannot add questions
- **Solution:** Check that backend is running and you're logged in as admin

**Issue:** Questions not appearing
- **Solution:** Refresh the page or check browser console for errors

## 📞 Support

For issues or questions, check the application logs:
- Backend logs: Terminal running `./mvnw spring-boot:run`
- Frontend logs: Browser Developer Console (F12)

---

**Congratulations!** Your Interview Preparation Website is now fully functional with admin capabilities! 🎉

