# 🧪 Employability Technical Test – Next.js + TypeScript

## 📌 Project Overview

This project is a technical assessment built with **Next.js 15** and **TypeScript**, consuming data from the public **Rick and Morty API**.

The objective of the exercise was **not to create a project from scratch**, but to **analyze, debug, refactor, and improve an existing codebase**, simulating a real-world development scenario.

---

## 🎯 Goals of the Refactor

- Understand and analyze an existing project
- Identify real issues related to logic, typing, and architecture
- Refactor code to improve maintainability and readability
- Apply proper TypeScript usage
- Fix runtime and build errors
- Improve user experience with minimal but effective UI feedback

---

## 🔍 Main Issues Found

During the initial analysis, the following problems were identified:

- Direct API calls inside components instead of using a service layer
- Incorrect handling of the Rick and Morty API response structure
- Extensive use of `any` and missing TypeScript typings
- Broken imports and references to non-existing components
- Components receiving inconsistent or undefined props
- Missing loading and error state handling
- Tailwind CSS not working due to breaking changes in the latest version

---

## 🔧 Technical Decisions & Improvements

### 1️⃣ API Consumption
- Centralized all API calls in `src/services/api.ts`
- Added proper error handling
- Typed API responses using TypeScript interfaces

### 2️⃣ TypeScript Improvements
- Removed unnecessary `any` usage
- Created reusable interfaces for:
  - API responses
  - Character entities
  - Component props
- Ensured the project compiles with no TypeScript errors

### 3️⃣ Component Architecture
- Respected the existing routing structure (`/home`)
- Refactored the main view to live under `src/app/home/page.tsx`
- Created a reusable and well-typed `CharacterCard` component
- Applied defensive programming to avoid runtime crashes

### 4️⃣ State Management
- Implemented proper `loading` and `error` states
- Improved user feedback during asynchronous operations

### 5️⃣ Tailwind CSS Setup
- Tailwind CLI could not be executed due to environment issues
- Tailwind CSS was configured manually
- Updated PostCSS configuration to support Tailwind v4 using `@tailwindcss/postcss`
- Ensured full compatibility with Next.js 15

---

## 🎨 UX & UI Improvements

- Responsive grid layout for character listing
- Clear visual hierarchy with a simple and readable design
- Semantic colors for character status (Alive / Dead / Unknown)
- Accessible images using `alt` attributes
- Subtle hover effects for better user feedback

---

## 🚧 Challenges Faced

- Tailwind CSS CLI execution issues due to the local npm environment
- Breaking changes introduced in Tailwind v4
- Inconsistent component usage causing runtime errors

All issues were resolved without rewriting the project from scratch, preserving the original structure as required.

---

## 🔮 Possible Improvements

Given more time, the following features could be added:

- Character detail page
- Pagination using API metadata
- Skeleton loaders for improved perceived performance
- Unit and integration tests

---

## ✅ Final Notes

This refactor focused on **maintainability, clarity, and correctness** rather than visual complexity.

The goal was to leave the project in a clean and understandable state so that any other developer could continue working on it without friction.

### Folder Structure Refactor

Reusable UI components were consolidated under `src/components` to avoid duplication and improve clarity.  
No routing or page-level components were moved to preserve the existing application flow.

---

## 🚀 Technologies Used

- Next.js 15
- TypeScript
- Tailwind CSS
- Rick and Morty API
