# OnyxVault

> A centralized, high-performance vault for securely managing and generating credentials with a polished glassmorphism interface.

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61dafb.svg?logo=react)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38b2ac.svg?logo=tailwind-css)
![Express](https://img.shields.io/badge/Express-5-000000.svg?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47a248.svg?logo=mongodb)

## 📸 Preview

| Home Page                               | Mobile Responsive                   |
| --------------------------------------- | ----------------------------------- |
| ![Landing Page](./screenshots/home.png) | ![Mobile](./screenshots/mobile.png) |

_(Note: I will manually add the image files to the /screenshots folder; please provide the markdown structure for them.)_

## 🚀 Key Features

- **Centralized Credential Management:** Engineered a seamless CRUD architecture allowing users to safely create, update, retrieve, and delete sensitive credentials.
- **Randomized Password Generation:** Implemented a strong random password generator (16+ characters with symbols) designed to combat brute-force vulnerabilities.
- **Glassmorphism UI Engine:** Architected a visually stunning, responsive interface leveraging Tailwind CSS 4 to deliver an intuitive and fluid user experience across devices.
- **One-Click Interactivity:** Integrated seamless copy-to-clipboard functionality accompanied by custom React Toastify notifications to provide instant visual feedback.

## 🛠 Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind CSS 4, Lucide React
- **Backend:** Node.js, Express 5, MongoDB Node Driver
- **Tools:** Git, npm, ESLint 9

## 📦 Installation & Setup

1. **Clone the repo:**

```bash
git clone https://github.com/hritikbytes/onyxvault-password-manager.git
cd onyxvault-password-manager
```

2. **Configure Environment Variables:**
   Create a `.env` file inside the `backend/` directory:

```env
MONGO_URI=mongodb://localhost:27017/onyxvault
```

3. **Start the Backend:**
   Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
npm run dev
```

4. **Start the Frontend:**
   Open a new terminal at the root of the project:

```bash
npm install
npm run dev
```

## 💡 Technical Challenges & Learning

One of the most significant challenges during development was ensuring data integrity when interacting locally with MongoDB while maintaining a synchronized React state. Specifically, updating credentials caused backend exceptions because the payload forwarded MongoDB's immutable `_id` field. Rather than changing the database schema or completely refactoring the frontend identifier mappings, I architected a tailored intercept within the API routing layer to rigorously prune strictly internal database fields prior to the `$set` operation. This deeply reinforced the absolute necessity of strict API boundary validation and taught me the importance of insulating the frontend UI from low-level database constraints.

## 🛣 Roadmap

- [ ] Implement user authentication leveraging JWT and secure cookie sessions.
- [ ] Engineer encryption-at-rest using AES-256 for all stored password fields.
- [ ] Add a visually interactive password strength meter with breach detection logic.
- [ ] Containerize the entire full-stack ecosystem with Docker for zero-friction deployments.

## 🤝 Contact

- **Developer:** Hritik Sharma
- **Links:** [LinkedIn](https://www.linkedin.com/in/hritiksharma0608/) | [Email](https://mail.google.com/mail/?view=cm&fs=1&to=hritiksharma.0608@gmail.com) | [GitHub](https://github.com/hritikbytes)
