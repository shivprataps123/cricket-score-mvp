# 🏏 Cricket Scores MVP

A full-stack Cricket Scores mobile application built as part of a technical assessment.

The project consists of:

- 📱 React Native Mobile Application (Expo + TypeScript)
- 🚀 Node.js + Express Backend (TypeScript)

The application displays cricket matches categorized as Live, Upcoming, and Completed, along with match details including scorecard and ball-by-ball commentary.

---

# Demo Features

## Mobile Application

- View cricket matches
- Live / Upcoming / Completed filters
- Pull to Refresh
- Match Details Screen
- Match Summary
- Score Summary
- Ball-by-Ball Commentary
- Loading State
- Error State
- Empty State
- Modern reusable UI components

## Backend

REST APIs built using Express.js

- Fetch all matches
- Filter matches by status
- Fetch match details
- Fetch ball-by-ball commentary

---

# Tech Stack

## Mobile

- React Native
- Expo
- TypeScript
- React Navigation
- Axios
- TanStack React Query

## Backend

- Node.js
- Express.js
- TypeScript

---

# Project Structure

```
cricket-scores-mvp
│
├── mobile
│   ├── assets
│   ├── src
│   │
│   ├── api
│   ├── components
│   ├── constants
│   ├── hooks
│   ├── navigation
│   ├── screens
│   ├── services
│   ├── store
│   ├── types
│   └── utils
│
└── backend
    ├── src
    │
    ├── controllers
    ├── data
    ├── routes
    ├── services
    ├── types
    └── utils
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>

cd cricket-scores-mvp
```

---

# Backend Setup

Navigate to backend

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Backend will start on

```
http://localhost:5000
```

---

# Mobile Setup

Open another terminal

```bash
cd mobile
```

Install dependencies

```bash
npm install
```

Start Expo

```bash
npm start
```

or

```bash
npx expo start
```

Scan the QR code using Expo Go.

---

# Important Configuration

Since the mobile app runs on a physical device, replace the API Base URL with your computer's local IP address.

Example:

```ts
baseURL: "http://192.168.1.15:5000";
```

Do NOT use

```text
http://localhost:5000
```

because the phone cannot access localhost.

---

# API Endpoints

## Get All Matches

```
GET /matches
```

---

## Get Live Matches

```
GET /matches?status=live
```

---

## Get Upcoming Matches

```
GET /matches?status=upcoming
```

---

## Get Completed Matches

```
GET /matches?status=completed
```

---

## Get Match Details

```
GET /matches/:id
```

Example

```
GET /matches/1
```

---

## Get Ball-by-Ball Commentary

```
GET /matches/:id/commentary
```

Example

```
GET /matches/1/commentary
```

---

# Application Flow

```
Home Screen

↓

Live
Upcoming
Completed

↓

Tap Match

↓

Match Details

↓

Match Summary

↓

Score Summary

↓

Ball-by-Ball Commentary
```

---

# Features Implemented

✅ React Native using TypeScript

✅ Node.js + Express backend

✅ REST API integration

✅ Axios

✅ React Query

✅ Live / Upcoming / Completed filtering

✅ Match Details

✅ Score Summary

✅ Commentary

✅ Pull To Refresh

✅ Loading State

✅ Error State

✅ Empty State

✅ Reusable Components

---

# Reusable Components

- Match Card
- Status Tabs
- Match Summary
- Score Summary
- Commentary List

---

# Assumptions

- Mock cricket data is used instead of a database.
- Match scores and commentary are static.
- Authentication is not included as it is outside the assignment scope.
- The project focuses on demonstrating clean architecture and API integration rather than production-ready functionality.

---

# Future Improvements

- Database integration (MongoDB/PostgreSQL)
- Authentication
- Real-time score updates using WebSockets
- Live commentary streaming
- Search matches
- Favorite teams
- Dark Mode
- Push Notifications
- Match Statistics
- Player Profiles
- Tournament Standings
- Offline Support
- Unit Testing
- End-to-End Testing

---

# Libraries Used

## Mobile

- React Navigation
- Axios
- TanStack React Query

## Backend

- Express
- CORS

---

# Development Commands

## Backend

Install dependencies

```bash
npm install
```

Run

```bash
npm run dev
```

Build

```bash
npm run build
```

Production

```bash
npm start
```

---

## Mobile

Install dependencies

```bash
npm install
```

Start Expo

```bash
npm start
```

Android

```bash
npm run android
```

iOS (macOS only)

```bash
npm run ios
```

Web

```bash
npm run web
```

---

# Author

Shiv Yadav

---

# License

This project was created for a technical assessment and is intended for demonstration purposes only.
