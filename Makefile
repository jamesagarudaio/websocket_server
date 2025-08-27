.PHONY: help build up down logs clean dev install test

# Default target
help:
	@echo "🚀 Demo Server - Available Commands:"
	@echo ""
	@echo "📦 Setup:"
	@echo "  install     Install npm dependencies"
	@echo "  build       Build Docker image"
	@echo ""
	@echo "🐳 Docker:"
	@echo "  up          Start all services with docker-compose"
	@echo "  down        Stop all services"
	@echo "  logs        Show logs from all services"
	@echo "  clean       Remove containers, images, and volumes"
	@echo ""
	@echo "🛠️  Development:"
	@echo "  dev         Start development server with nodemon"
	@echo "  test        Run tests"
	@echo ""
	@echo "📊 Status:"
	@echo "  status      Show running containers"
	@echo "  health      Check application health"

# Install dependencies
install:
	@echo "📦 Installing npm dependencies..."
	npm install

# Build Docker image
build:
	@echo "🔨 Building Docker image..."
	docker-compose build

# Start services
up:
	@echo "🚀 Starting services..."
	docker-compose up -d
	@echo "✅ Services started! Check http://localhost:3000"

# Stop services
down:
	@echo "🛑 Stopping services..."
	docker-compose down

# Show logs
logs:
	@echo "📋 Showing logs..."
	docker-compose logs -f

# Clean up everything
clean:
	@echo "🧹 Cleaning up..."
	docker-compose down -v --rmi all
	docker system prune -f
	@echo "✅ Cleanup completed!"

# Development mode
dev:
	@echo "🛠️  Starting development server..."
	npm run dev

# Run tests
test:
	@echo "🧪 Running tests..."
	npm test

# Show status
status:
	@echo "📊 Container status:"
	docker-compose ps

# Health check
health:
	@echo "🏥 Checking application health..."
	@curl -s http://localhost:3000/health | jq . || echo "❌ Service not responding"

# Quick start (install + build + up)
quick: install build up
	@echo "🎉 Quick start completed!"
	@echo "🌐 Server running at: http://localhost:3000"
	@echo "📱 Health check: http://localhost:3000/health"
