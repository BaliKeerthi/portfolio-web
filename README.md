# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 🌐 Bali Keerthi - Personal Portfolio Website

## 📌 Project Overview

This is a responsive personal portfolio website built using **React (Vite)**.  
The website showcases my skills, projects, education, and contact information.

It is designed with modern UI principles, interactive elements, and responsive layout to ensure a smooth user experience across devices.

---

## 🚀 Live Demo

(After deployment, add your link here)

Example:
https://your-portfolio.vercel.app

---

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Git & GitHub
- Vercel (Deployment)

---

## 📂 Project Structure
portfolio-react/
│
├── public/
│ ├── profile.png
│ ├── resume.pdf
│ ├── project1.png
│ ├── project1b.png
│ ├── project1c.png
│ ├── project2.png
│ ├── project2b.png
│ ├── project2c.png
│ ├── project3.png
│ ├── project3b.png
│ └── project3c.png
│
├── src/
│ ├── App.jsx
│ ├── App.css
│ └── main.jsx
│
├── package.json
└── README.md


---

## ✨ Features

### 🔹 Home Section
- Introduction with profile image
- Resume download option
- GitHub profile link
- Smooth navigation

### 🔹 About Section
- Detailed professional summary
- Education details
- Technical skills
- Strengths

### 🔹 Projects Section
- Reusable `ProjectCard` component
- Multiple images per project
- Image slider with next/previous buttons
- Responsive project grid layout
- Clean hover effects

### 🔹 Contact Section
- Contact form with validation
- Success alert message
- Contact details (Phone, Email, Location)

### 🔹 Navigation
- Active navbar highlighting on scroll
- Smooth scrolling between sections

---

## ⚙️ Installation & Running Locally

### 1️⃣ Clone the repository


run in vscode ::npm run dev