#!/bin/bash

echo "🚀 Interview Preparation Platform - Setup Script"
echo "================================================"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit .env file and add your Gemini API key!"
    echo ""
    read -p "Press Enter to continue after updating .env file..."
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Ask user for setup type
echo "Choose setup type:"
echo "1. Docker (Recommended - All services in containers)"
echo "2. Local Development (Backend and Frontend run locally)"
read -p "Enter your choice (1 or 2): " choice

if [ "$choice" == "1" ]; then
    echo ""
    echo "🐳 Starting Docker setup..."
    echo ""
    
    # Build and start containers
    docker-compose up --build -d
    
    echo ""
    echo "✅ Docker containers are starting..."
    echo ""
    echo "Waiting for services to be ready..."
    sleep 10
    
    echo ""
    echo "🎉 Setup complete!"
    echo ""
    echo "Access the application:"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:8080"
    echo "  Database: localhost:5432"
    echo ""
    echo "To view logs: docker-compose logs -f"
    echo "To stop:      docker-compose down"
    echo ""
    
elif [ "$choice" == "2" ]; then
    echo ""
    echo "💻 Setting up local development environment..."
    echo ""
    
    # Check if Java is installed
    if ! command -v java &> /dev/null; then
        echo "❌ Java is not installed. Please install Java 21."
        exit 1
    fi
    
    # Check if Node.js is installed
    if ! command -v node &> /dev/null; then
        echo "❌ Node.js is not installed. Please install Node.js 18+."
        exit 1
    fi
    
    echo "✅ Java and Node.js are installed"
    echo ""
    
    # Start PostgreSQL with Docker
    echo "🐘 Starting PostgreSQL database..."
    docker-compose up -d postgres
    
    echo ""
    echo "Waiting for database to be ready..."
    sleep 5
    
    # Install frontend dependencies
    echo ""
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
    
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "To start the application:"
    echo ""
    echo "Terminal 1 (Backend):"
    echo "  ./mvnw spring-boot:run"
    echo ""
    echo "Terminal 2 (Frontend):"
    echo "  cd frontend && npm start"
    echo ""
    echo "Access the application:"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:8080"
    echo ""
    
else
    echo "Invalid choice. Exiting."
    exit 1
fi

