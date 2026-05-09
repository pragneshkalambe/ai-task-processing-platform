# AI Task Processing Platform (MERN + Redis + Python Worker + Kubernetes)

## 🚀 Overview
This project is a full-stack AI Task Processing Platform built using the MERN stack with a Python-based background worker system. It supports asynchronous task execution using Redis queue and is containerized using Docker and deployed on Kubernetes (Minikube).

---

## 🧩 Features

- User authentication (JWT-based login & registration)
- Create AI processing tasks
- Async task execution using Redis queue
- Worker processes tasks in background (uppercase, lowercase, reverse string, word count)
- Real-time task status tracking (pending, running, success, failed)
- Task result storage and logs
- Full containerized architecture
- Kubernetes deployment of all services

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)

### Backend
- Node.js
- Express.js
- MongoDB

### Worker
- Python
- Redis Queue Consumer

### Infrastructure
- Docker
- Docker Compose
- Kubernetes (Minikube)
- Redis

---

## ⚙️ System Architecture

User → Frontend → Backend API → Redis Queue → Python Worker → MongoDB → Response Updated

---

## 🐳 Docker Setup

Each service has its own Dockerfile:

- frontend
- backend
- worker

Run locally using:

```bash
docker-compose up --build