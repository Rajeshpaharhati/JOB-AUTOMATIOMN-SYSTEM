# Job Automation System 🚀

A MERN Stack based Job Automation System that helps users streamline their job search process by automating job discovery, resume management, application tracking, and email notifications.

## 📌 Overview

This project is designed to assist job seekers by providing a centralized platform to:

* Upload and manage resumes
* Search jobs using custom keywords
* Automate job application workflows
* Track application history
* Store application records in MongoDB
* Receive email notifications for automation activities

> **Note:** Due to anti-bot protections implemented by most job portals (CAPTCHA, OTP verification, external ATS systems, etc.), the application currently functions as a **semi-automated job application system**.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Automation

* Playwright

### Authentication

* JWT (JSON Web Tokens)
* bcrypt.js

### File Handling

* Multer

### Email Service

* Nodemailer

---

## ✨ Features

### User Authentication

* User Registration
* User Login
* JWT Authentication

### Resume Management

* Upload Resume (PDF/DOCX)
* Store Resume on Server

### Job Automation

* Search jobs by keyword
* Open job listings automatically
* Detect application pages
* Attempt resume uploads where supported

### Application Tracking

* Save application history
* View applied jobs dashboard
* Monitor automation results

### Notifications

* Email confirmation after automation execution

---

## 📂 Project Structure

```bash
job-automation-system/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── server/
│   ├── automation/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── uploads/
│   ├── utils/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/job-automation-system.git

cd job-automation-system
```

### Backend Setup

```bash
cd server

npm install
```

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

EMAIL=your_email@gmail.com

APP_PASSWORD=your_gmail_app_password
```

Run Backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client

npm install

npm run dev
```

---

## 🚀 Usage

1. Register a new account.
2. Login to the dashboard.
3. Upload your resume.
4. Enter a job keyword (e.g., Java Developer, MERN Developer).
5. Start automation.
6. Monitor application history.
7. Receive email confirmation when automation completes.

---

## 📧 Email Configuration

To enable email notifications:

1. Enable Two-Factor Authentication on Gmail.
2. Generate a Gmail App Password.
3. Add credentials to the `.env` file.

---

## ⚠️ Limitations

Many modern job portals implement security measures that prevent fully automated applications:

* CAPTCHA verification
* OTP authentication
* Multi-step ATS workflows
* Anti-bot detection systems
* Dynamic form rendering

Because of these restrictions, the system operates as a **semi-automated application assistant** rather than a fully autonomous job application bot.

---

## 🔮 Future Enhancements

* AI Resume Analysis
* Skill Matching Engine
* AI Cover Letter Generator
* Multiple Job Portal Support
* Application Analytics Dashboard
* Automated Job Recommendations
* User Profile Management
* Cloud Resume Storage

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 👨‍💻 Author

**Rajesh Pal**

MCA Student | MERN Stack Developer | Full Stack Enthusiast

GitHub:  https://github.com/Rajeshpaharhati
LinkedIn: http://www.linkedin.com/in/rajesh-pal69b93324

---

⭐ If you found this project helpful, please consider giving it a star on GitHub.
