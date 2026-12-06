# 😊 React Redux Assignment — Typed Mood Tracker

![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript_5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_5-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Typed **React 19 + TypeScript + Redux 5 (`react-redux` v9)** mood counter application with Redux DevTools integration and Netlify deployment config (`netlify.toml`).

---

## 🔁 Unidirectional Redux Data Flow

```mermaid
flowchart LR
    INC["HappyIncrementor / SadIncrementor"] -->|"dispatch(happy / sad action)"| ACT["actions.ts"]
    ACT --> RED["store.ts reducer (happyCount, sadCount)"]
    RED --> SEL["selectors.ts"]
    SEL --> TRK["HappyTracker / SadTracker"]
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```