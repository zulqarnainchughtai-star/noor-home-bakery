# 🍰 Noor Home Bakery

> A simple, responsive bakery website where customers can explore cakes, check sizes & prices, and place pre-orders directly on WhatsApp.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Framework](https://img.shields.io/badge/Framework-None-success?style=for-the-badge)

---

## 📖 About This Project

**Noor Home Bakery** is a simple, responsive bakery website where customers can explore different cakes, check their sizes and prices, and place pre-orders through WhatsApp.

This project was developed as part of a **Front-End Web Development Internship task**.

The main goal was to create a clean, mobile-friendly website that makes browsing cakes and placing orders easy, **even for visitors using slower internet connections.**

---

## ✨ Features

| Feature | Description |
| :--- | :--- |
| 🍰 **Cake Catalogue** | Displays cakes with names, categories, sizes, and prices |
| 🔍 **Category Filters** | Filter cakes by Eggless, Fresh Cream, and Fondant |
| 💬 **WhatsApp Ordering** | Contact the bakery directly to place pre-orders |
| 📱 **Responsive Design** | Works on mobile, tablet, and desktop |
| 🖼️ **Optimized Images** | Compressed images for faster loading |
| ⚡ **Lazy Loading** | Images below the fold load only when needed |

---

## 🛡️ Progressive Enhancement

The website is **first built using HTML and CSS**. Its essential content does not depend on JavaScript.

Even if JavaScript is disabled or unavailable:

- ✅ All cakes remain visible
- ✅ Cake names and prices are available
- ✅ Customers can still open WhatsApp using the basic ordering link
- ✅ Customers can manually enter the cake name and size in their message

JavaScript only adds extra functionality when it is available.

---

## ⚙️ JavaScript Functionality

When JavaScript runs:

- Filter buttons become active
- Customers can filter cakes by category
- The cake catalogue updates according to the selected filter

---

## 💬 WhatsApp Ordering

The website supports two ordering experiences:

### 1. Without JavaScript
A basic WhatsApp link opens a conversation with the bakery. Customers can manually enter the cake name and size.

### 2. With JavaScript
The selected cake name and size are automatically included in the WhatsApp message.

> **Example Message:**
> ```
> Cake: Chocolate Dream
> Size: 3 lb
> ```

This makes ordering easier and saves customers from entering product details manually.

---

## 🚀 Performance Optimization

Performance was an important part of this project.

- ✅ Optimized and compressed images
- ✅ Added lazy loading where appropriate
- ✅ Avoided unnecessary libraries and frameworks
- ✅ Used lightweight JavaScript
- ✅ Tested and improved performance using Lighthouse

---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **Vanilla JavaScript**

> No front-end framework was used.

---

## ▶️ How to Run

1. Download or clone this repository
2. Open the project folder
3. Open `index.html` in your web browser

You can also open the project in Visual Studio Code and use the **Live Server** extension.

> No installation or build process is required.

---

## 📁 Project Structure

```
noor-home-bakery/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   └── icons/
├── README.md
└── DECISIONS.md
```

## 🌐 Live Website

https://zulqarnainchughtai-star.github.io/noor-home-bakery/

---

## 🎯 Project Purpose

This project demonstrates:
- Responsive Web Design
- Progressive Enhancement
- JavaScript Functionality
- Accessibility
- Basic Web Performance Optimization

---

<p align="center">Made with ❤️ for Noor Home Bakery</p>