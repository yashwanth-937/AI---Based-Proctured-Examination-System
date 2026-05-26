# AI Proctored Examination System 🎓

An AI-powered online examination platform with automated proctoring using OpenCV and MongoDB.  
The system enables secure online examinations by monitoring student activity and detecting suspicious behavior during exams.

---

## ✨ Key Features

### 👨‍🏫 Admin Module
- Create exams with custom questions and answers
- Generate unique exam codes
- View student results and scores
- Monitor cheating logs

### 👨‍🎓 Student Module
- Student login/signup
- Attend exams using exam code
- Automatic score evaluation
- Auto-submit on tab switching

### 🤖 AI Proctoring
- Face detection using OpenCV
- Detects:
  - No face detected
  - Multiple faces detected
  - Tab switching
- Stores cheating logs with timestamps

---

## 🛠️ Tech Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- OpenCV (Python)

---

## 📂 Project Structure

```bash
ai-proctored-exam
│
├── models
├── opencv
├── public
├── frames
├── server.js
└── package.json
```

---

## 📊 System Workflow

1. Admin creates an exam with questions and correct answers  
2. Student enters exam code and starts the exam  
3. Webcam monitoring begins automatically  
4. OpenCV continuously checks for suspicious activities  
5. System logs cheating events and evaluates score automatically  
6. Admin can view final results and cheating logs

---

## 🔐 Proctoring Features

| Detection Type | Description |
|---|---|
| No Face Detection | Detects if student leaves camera |
| Multiple Face Detection | Detects additional people |
| Tab Switching Detection | Auto submits exam on switching tabs |

---

## 📸 Project Screenshots

### 🔑 Login Page
_Add screenshot here_

### 👨‍🏫 Admin Dashboard
_Add screenshot here_

### 📝 Student Exam Page
_Add screenshot here_

### 📊 Results Dashboard
_Add screenshot here_

---

## 👨‍💻 Developed By

**Yashwanth Kumar**

