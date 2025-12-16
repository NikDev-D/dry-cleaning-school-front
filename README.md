# 🧼 Dry-Cleaning School — Frontend

Фронтенд учебной платформы онлайн-школы по химчистке мягкой мебели.  
React + TypeScript + Vite + Tailwind + Feature-Sliced Design + Video.js (HLS).

---

## 🚀 Стек технологий

### **Основное**

- **React 18**
- **TypeScript**
- **Vite**
- **Feature-Sliced Design (FSD)**
- **React Router v7**
- **TailwindCSS**

### **UI**

- **Video.js** — стабильный HLS-плеер (для ссылок .m3u8)
- Собственные компоненты:
    - `PageTitle`
    - `VideoPlayer`
    - Sidebar + Accordion

### **State-менеджмент**

- Базовый React state (`useState`, `useEffect`)
- API-функции в `shared/api`
- Возможность перехода на **Zustand** или **RTK Query** после добавления авторизации или большого числа эндпоинтов

---

## 📁 Структура проекта (FSD)

---

## 🔌 API

### **Запрос урока**

import { fetchLesson } from "@/shared/api/fetchLesson";

useEffect(() => {
fetchLesson("promo").then(setLesson);
}, [])

export interface Lesson {
id: number;
slug: string;
title: string;
description: string;
videoUrl: string;
createdAt: string;
}
Видео (Bunny Stream → HLS)

Используем компонент:

src/shared/ui/VideoPlayer