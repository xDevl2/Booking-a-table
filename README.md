# Little Lemon Restaurant 🍋

> Capstone project for the Meta Front-End Developer Professional Certificate.

This repository contains the source code for the Little Lemon restaurant website. The application is a React-based front-end that allows users to reserve a table, focusing on functional components, state management, and accessible form validation.

## 🚀 Features

* **Table Reservation System:** A fully functional form to book tables.
* **Dynamic State Management:** Uses `useReducer` to handle state changes for available booking times based on the selected date.
* **Client-Side Validation:** Ensures valid inputs for date, time, and guest count before submission.
* **Mock API Integration:** Simulates API calls (`fetchAPI` and `submitAPI`) to retrieve available slots and confirm bookings.
* **Responsive Design:** Adapts to mobile, tablet, and desktop screens.
* **Unit Testing:** Includes tests written with React Testing Library to verify component rendering and logic.
* **Accessibility (a11y):** Semantic HTML tags and ARIA labels used throughout for screen reader compatibility.

## 🛠️ Tech Stack

* **React.js:** Component-based UI architecture.
* **React Router:** For Single Page Application (SPA) navigation.
* **CSS:** Custom styling (no external UI libraries used).
* **Jest & React Testing Library:** For unit testing.

## 📂 Project Structure

```bash
src/
├── api.js           # Mock API logic for generating times
├── App.js           # Main app component & routing
├── BookingForm.js   # The reservation form component
├── Main.js          # State container & reducer logic
├── App.test.js      # Unit tests
└── index.js         # Entry point