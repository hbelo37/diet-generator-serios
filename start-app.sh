#!/bin/bash

echo "🚀 Starting Indian Diet Planner Application..."

# Kill any existing processes
echo "🔄 Stopping existing processes..."
pkill -f "node index.js" 2>/dev/null
pkill -f "react-scripts" 2>/dev/null
sleep 3

# Start backend on port 3000
echo "📡 Starting Backend API on port 3000..."
cd "$(dirname "$0")"
npm start &
BACKEND_PID=$!
sleep 5

# Check if backend is running
if curl -s http://localhost:3000/health > /dev/null; then
    echo "✅ Backend is running on http://localhost:3000"
else
    echo "❌ Backend failed to start"
    exit 1
fi

# Start frontend on port 3001
echo "🎨 Starting Frontend on port 3001..."
cd frontend
PORT=3001 npm start &
FRONTEND_PID=$!

echo "⏳ Waiting for frontend to start..."
sleep 15

# Check if frontend is running
if curl -s http://localhost:3001 | grep -q "react\|html"; then
    echo "✅ Frontend is running on http://localhost:3001"
else
    echo "❌ Frontend failed to start properly"
    echo "🔍 Checking what's on port 3001..."
    curl -s http://localhost:3001 | head -5
fi

echo ""
echo "🎉 Application started!"
echo "📡 Backend API: http://localhost:3000"
echo "🎨 Frontend: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both services"

# Wait for user to stop
wait
