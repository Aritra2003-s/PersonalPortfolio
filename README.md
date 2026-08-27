# 🚀 Aritra Sarkar — Personal Portfolio & Web Showcase

A high-performance, modern personal portfolio website built for **Aritra Sarkar** (Full Stack MERN Developer & Computer Science Engineer). Featuring interactive 3D WebGL visuals, smooth Lenis scrolling, Framer Motion animations, a responsive Bento-style project grid, an interactive Resume viewer, and direct WhatsApp enquiry integration.

![Portfolio Preview](src/assets/profile.jpg)

---

## ✨ Features

- **🎨 Modern Dark Glassmorphism Aesthetic**: Sleek color palette tailored with custom CSS design tokens (`accent-indigo`, `accent-cyan`, `accent-emerald`).
- **🌐 Interactive 3D WebGL Canvas**: Built with **Three.js**, `@react-three/fiber`, and `@react-three/drei` featuring 3D glass bubbles, micro-geometries, ambient point lights, and smooth floating wave animations.
- **📜 Interactive Printable Resume Modal**: View, inspect, or print Aritra Sarkar's complete official resume directly inside the application.
- **⚡ Smooth Scrolling**: Integrated with **Lenis Smooth Scroll** for a fluid scrolling experience across all sections.
- **💼 Featured Projects Showcase**:
  - **Finova — Personal Finance Dashboard** ([GitHub Repo](https://github.com/Aritra2003-s/Financial-Dashboard)): React 19, RBAC security system, Context API & `useReducer`.
  - **EcoBin — Waste Management System** ([GitHub Repo](https://github.com/Aritra2003-s/ECOBIN)): Digitized garbage collection ecosystem with real-time bin monitoring & JWT auth.
  - **Indian E-Bookstore Database & Retail Analytics System** ([GitHub Repo](https://github.com/Aritra2003-s/sql-bookstore-analytics)): Production-style SQL analytics system for database design, order workflows, customer segmentation, and BI KPI reporting.
  - **Student Exam Performance Analytics System** ([GitHub Repo](https://github.com/Aritra2003-s/SQL_Student-Exam-Performance-Analytics)): Enterprise-grade MySQL 8.0+ 3NF relational database architecture for academic records, attendance tracking, and business intelligence reporting.
- **📲 Direct WhatsApp Enquiry Form**: Submitting the contact form formats and dispatches enquiries directly to Aritra's phone (+91 8101507172).
- **🎓 Detailed Experience & Education**: NSHM Knowledge Campus B.Tech CSE (8.23 CGPA), Webstack Academy (WSA) MERN Internship, Aarya Trans Pvt Ltd SAP ERP experience, and Besant Technologies Full Stack certification.

---

## 🛠️ Technology Stack

- **Core**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS v4, PostCSS, Vanilla CSS Tokens
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Scrolling**: `@studio-freight/lenis`
- **Icons**: Lucide React, Custom SVG Icons

---

## 📁 Project Structure

```text
portfolio/
├── public/                  # Static assets & favicons
├── src/
│   ├── assets/              # Profile photo & project screenshots
│   │   ├── profile.jpg
│   │   └── ecobin.png
│   ├── components/          # Reusable UI sections & modals
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Icons.tsx
│   │   ├── LenisProvider.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── ResumeModal.tsx
│   │   └── Skills.tsx
│   ├── lib/                 # Utility functions (cn helper)
│   ├── App.tsx              # Master layout component
│   ├── index.css            # Design tokens, variables & typography
│   └── main.tsx             # React entry point
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have Node.js (v18.0.0 or higher) and npm installed on your machine.

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Aritra2003-s/portfolio.git
   cd portfolio
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` (or the port displayed in your terminal) to view the site in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

5. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 👨‍💻 Developer Information

- **Name**: Aritra Sarkar
- **Role**: Full Stack Developer (MERN) / CS Engineer
- **Education**: B.Tech in Computer Science Engineering (NSHM Knowledge Campus, Durgapur | CGPA: 8.23)
- **Location**: Asansol, West Bengal, India
- **Phone**: [+91 8101507172](tel:+918101507172)
- **Email**: [sarkararitra2003@gmail.com](mailto:sarkararitra2003@gmail.com)
- **GitHub**: [github.com/Aritra2003-s](https://github.com/Aritra2003-s)
- **LinkedIn**: [linkedin.com/in/aritra-sarkar-7804a5218](https://www.linkedin.com/in/aritra-sarkar-7804a5218)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
