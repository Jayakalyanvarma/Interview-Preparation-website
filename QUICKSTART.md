# 🚀 Quick Start Guide

Get the Interview Preparation Platform up and running in 5 minutes!

## Prerequisites

- Docker and Docker Compose installed
- Google Gemini API Key ([Get it here](https://makersuite.google.com/app/apikey))

## Step 1: Get Your Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## Step 2: Setup Environment

```bash
# Copy the environment template
cp .env.example .env

# Edit .env and paste your API key
# Replace YOUR_GEMINI_API_KEY_HERE with your actual key
nano .env  # or use any text editor
```

Your `.env` file should look like:
```
GEMINI_API_KEY=AIzaSyC...your_actual_key_here
```

## Step 3: Run the Application

### Option A: Using Setup Script (Recommended)
```bash
./setup.sh
```

### Option B: Manual Docker Compose
```bash
docker-compose up --build
```

## Step 4: Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080

## Step 5: Explore Features

### 1. Browse Interview Questions
- Click on any subject card (Python, SQL, etc.)
- Select a topic from the sidebar
- Click on questions to view detailed answers

### 2. Try the AI Chatbot
- Click "AI Chatbot" in the navigation
- Ask any interview-related question
- Get instant AI-powered responses

### 3. Create an Account (Optional)
- Click "Login" in the navigation
- Switch to "Register" tab
- Create your account

## Common Commands

```bash
# View logs
docker-compose logs -f

# Stop the application
docker-compose down

# Restart services
docker-compose restart

# Remove all data and start fresh
docker-compose down -v
docker-compose up --build
```

## Troubleshooting

### Issue: "Cannot connect to database"
**Solution**: Wait a few seconds for PostgreSQL to initialize, then restart:
```bash
docker-compose restart backend
```

### Issue: "Gemini API error"
**Solution**: Check your API key in `.env` file and restart:
```bash
docker-compose restart backend
```

### Issue: "Port already in use"
**Solution**: Stop the conflicting service or change ports in `docker-compose.yml`

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the API endpoints
- Customize the questions and topics
- Add your own subjects

## Need Help?

- Check the [README.md](README.md) for detailed documentation
- Review Docker logs: `docker-compose logs`
- Open an issue on GitHub

---

**Enjoy your interview preparation! 🎯**

