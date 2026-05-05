# Mission Board Assignment

## 🚀 Overview

This is a full-stack task management application built using Django REST Framework (backend) and React (frontend).
The project was initially broken and has been fixed, connected, and made fully functional.

---

## 🛠 Tech Stack

* Backend: Django, Django REST Framework
* Frontend: React (Vite)
* Database: SQLite
* Authentication: Token-based authentication

---

## ✨ Features

* User login with token authentication
* Create new tasks
* View tasks (with pagination)
* Shuffle task order (stress feature)
* Filter overdue tasks
* REST API integration

---

## ⚙️ Setup Instructions

### Backend

```
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

---

### Frontend

```
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoints

* POST /api/auth/token/
* GET /api/tasks/
* POST /api/tasks/
* POST /api/tasks/reorder/

---

## 🐞 Fixes Done

* Fixed pagination handling issue
* Fixed create task refresh issue
* Connected frontend with backend APIs
* Fixed broken project structure

---

## 👤 Author

Muskan Gupta
