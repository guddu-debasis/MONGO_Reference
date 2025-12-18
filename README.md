# MONGO_Reference

**MONGO_Reference** is a Node.js REST API project that demonstrates how to build a backend using **Express** and **MongoDB**.  
This project includes route handling, controllers, and models to interact with a MongoDB database.

---

## 🚀 Features

- RESTful API built with **Node.js** and **Express**
- **MongoDB** integration for data storage
- MVC-like directory structure (models, controllers, routes)
- Supports basic CRUD operations
- Easy to extend for any custom use case

---

## 🔧 Tech Stack

This project uses:

- **JavaScript (ES6+)**
- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose** (for ODM)
- **npm** for package management

---

## 📁 Project Structure

📦root
├── 📂config
├── 📂controllers
├── 📂model
├── 📂routes
├── .gitignore
├── package.json
└── server.js

---

```bash

---

## ⚙️ Prerequisites

Make sure you have **Node.js** and **npm** installed:

```bash
node -v
npm -v
```

🛠️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/guddu-debasis/MONGO_Reference.git
cd MONGO_Reference
```

### 2. Install dependencies

```bash
npm i
```
### 3. Configure environment

Create a .env file in the root and add your MongoDB connection string:

```bash
MONGO_URI=<your_mongodb_connection_string>
PORT=5000
```

### ▶️ Run the Project

Start the server:
```bash
npm start
```

By default, the API will run on http://localhost:5000

You can now test the routes (CRUD operations) using Postman or any API client.

📌 Example Routes (Update as per your implementation)
Method	Endpoint	Description
GET	/api/items	Get all items
GET	/api/items/:id	Get single item
POST	/api/items	Create a new item
PUT	/api/items/:id	Update an item
DELETE	/api/items/:id	Delete an item