# Redux + JWT Mock Demo

## Overview
This is a small React application built to demonstrate **Redux** concepts and a **mock JWT authentication flow**.

The app has two screens:
1. **Login Page** – user enters an email and logs in.
2. **Dashboard (Protected Page)** – only visible after login, shows the user email and a fake JWT token.  
The user can also log out to return to the login page.

---

## Technologies Used
- React (Vite)
- Redux Toolkit
- React-Redux

---

## How Redux Is Used (Concept Breakdown)

### 0. State
Global application state is stored in Redux inside the **auth slice**:
```js
{
  user: null,
  token: null,
  isLoggedIn: false
}
