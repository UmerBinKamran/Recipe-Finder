Readme · MD
Copy

# 🍽️ Recipe Finder

A multi-page Recipe Finder web app built with React, React Router DOM, and React-Bootstrap. Browse and filter 12 traditional Pakistani recipes by category with detailed ingredient and step-by-step cooking instructions.

---

## 🚀 Live Demo

[View on Vercel](#) <!-- Replace with your Vercel link -->

---

## 📸 Features

- 🔍 Filter recipes by category — All, Breakfast, Lunch, Dinner
- 📄 Multi-page navigation with React Router DOM
- 🧾 Detailed recipe pages with ingredients and cooking steps
- 📱 Fully responsive layout using React-Bootstrap
- 🚫 Custom 404 Not Found page

---

## 🛠️ Built With

- [React](https://reactjs.org/) — UI library
- [React Router DOM](https://reactrouter.com/) — Client-side routing
- [React-Bootstrap](https://react-bootstrap.github.io/) — UI components and responsive layout
- [Bootstrap 5](https://getbootstrap.com/) — CSS framework

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── FilterBar.jsx
│   ├── RecipeCard.jsx
│   └── RecipeList.jsx
├── pages/
│   ├── Home.jsx
│   ├── RecipeDetail.jsx
│   └── NotFound.jsx
├── data/
│   └── recipes.js
├── App.jsx
└── index.js
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have **Node.js** and **npm** installed.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/UmerBinKamran/recipe-finder.git
```

2. Navigate into the project directory:

```bash
cd recipe-finder
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit:

```
http://localhost:5173
```

---

## 📂 Pages & Routes

| Route         | Page          | Description                        |
| ------------- | ------------- | ---------------------------------- |
| `/`           | Home          | Browse and filter all recipes      |
| `/recipe/:id` | Recipe Detail | Full ingredients and cooking steps |
| `*`           | Not Found     | 404 page for unknown routes        |

---

## 👨‍💻 Author

**Umer Bin Kamran**  
[@UmerBinKamran](https://github.com/UmerBinKamran)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
