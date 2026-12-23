
# Smart Expense Tracker

## Project Description

Smart Expense Tracker is a mobile-first Progressive Web App
designed to help users manage their daily expenses, organize
spending categories, set budgets and convert currencies.

## Live Application

https://smart-expense-tracker-dusky-theta.vercel.app

## Features

- Dashboard with total expenses and transaction count
- Add and delete expenses
- Expense history and transaction details
- Custom spending categories
- Category budgets and progress indicators
- Currency conversion using a public API
- Form validation and user feedback
- Persistent data using LocalStorage
- Installable Progressive Web App (PWA)

## Technologies Used

- React
- Vite
- Material UI
- React Router
- JavaScript
- CSS
- LocalStorage
- Frankfurter API
- Vite PWA Plugin
- GitHub
- Vercel

## Application Screenshot

![Dashboard](screenshots/dashboard.png)

## Installation Instructions

1. Clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL displayed in the terminal.

## Production Build

Run `npm run build` to create the production version.

Run `npm run preview` to preview the production version.

## Public API

The application uses the Frankfurter API to retrieve
currency exchange rates.

Endpoint:
https://api.frankfurter.dev/v2/rate/CAD/INR

The application supports CAD, INR, USD and EUR, with
loading, error and empty-result states.

## PWA Features

The application includes a web app manifest, custom icons
and a service worker. Currency conversion requires an
internet connection.

## AI Assistance

ChatGPT was used to assist with code development, debugging,
PWA configuration, icon creation and documentation.

## Course Information

- Course: iOS Mobile Application 1
- Course Code: 420-A07-TV
- College: TAV College
- Instructor: Mendel Jacks
- Project Type: Individual Final Project
- Semester: Fall 2026
