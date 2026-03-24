# 🚀 React Employee Management System

A simple and efficient **Employee Management System** built using **React JS (Vite)**.  
This project uses **JSON Server** to simulate a backend API and **Concurrently** to run both frontend and backend together.

---

## ✨ Features

- User Login Authentication  
- Add Employee  
- View Employees  
- Add Tasks  
- Task Management  
- API Handling using Axios  
- State Management using Redux Toolkit  
- Fake REST API using JSON Server  

---

## 🛠️ Tech Stack

- React JS (Vite)  
- Redux Toolkit  
- Axios  
- JSON Server  
- Concurrently  
- JavaScript  
- Bootstrap / CSS  

---

## 🔐 Demo Login Credentials

Email: admin@gmail.com  
Password: 1234  

---

## 📂 Project Structure

```
src
│
├── api
│   └── axiosInstance.js
│
├── app
│   └── store.js
│
├── components
│   └── Header.jsx
│
├── features
│   ├── task
│   │   └── taskSlice.js
│   │
│   └── user
│       └── userSlice.js
│
├── pages
│   ├── AddEmployee.jsx
│   ├── AddTask.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   └── ViewEmployee.jsx
│
├── App.jsx
└── main.jsx
```

---

## 📡 JSON Server

### 📁 Database File

```
db.json
```

### 🔌 API Endpoints

```
GET    /employees
POST   /employees
GET    /tasks
POST   /tasks
```

---

## 📜 Scripts

```json
"scripts": {
  "client": "vite",
  "server": "json-server --watch db.json --port 3000",
  "dev": "concurrently \"npm run server\" \"npm run client\""
}
```

---

## 📸 Screenshot

### Dashboard
![Dashboard](/src/assets/dashboard.png)

### Task Form
![Task Form](/src/assets/task-form.png)

### Task List
![Task List](/src/assets/task-list.png)

### User Form
![User Form](/src/assets/user-form.png)

### User List
![User List](/src/assets/user-list.png)

---

## 👩‍💻 Author

**Devanshi Parekh**    