# 📖 RPG-CRM — Guild Journal Frontend

> **Part of the RPG-CRM Full-Stack Ecosystem**  
> 🔗 **[Backend Repository](https://github.com/TailovRabadan/rpgcrm-backend/tree/master)**

Interactive RPG-styled client for **RPG-CRM**, designed as a physical **Guild Journal** with bookmark navigation, raid boss health bars, quest boards, and guild treasury management.

---

## 🏗️ System Architecture

```text
[ React + TypeScript + Vite ]  ──( REST API + JWT )──>  [ Spring Boot 4 Backend ]  ──>  [ PostgreSQL + Flyway ]
    (rpgcrm-frontend)                                         (rpgcrm-backend)
```

---

## 🛠️ Tech Stack

* **Framework:** React 19, TypeScript, Vite
* **HTTP & Auth:** Axios with automatic JWT Bearer interceptor
* **Design & Typography:** Figma UI/UX Concept, Custom CSS, `Intel One Mono`

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
Make sure the [backend service](https://github.com<your-username>/rpgcrm) is running on `http://localhost:8080`, then run:
```bash
npm run dev
```

* **Frontend URL:** `http://localhost:5173`
