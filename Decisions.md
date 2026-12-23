# 🧠 Project Design Decisions

> Why Noor Home Bakery was built the way it was — simple, fast, and easy to order from.

---

## 🎯 Main Goal

For **Noor Home Bakery**, I focused on making it easy for visitors to:

1.  Browse cakes
2.  Understand their prices
3.  Start an order without unnecessary steps

Since many visitors may arrive through **Instagram on mobile phones**, I prioritized a mobile-friendly layout and made the important information easy to find.

---

## 🛠️ Why No Framework?

I chose **HTML, CSS, and Vanilla JavaScript** instead of using a front-end framework.

| Decision | Reason |
| :--- | :--- |
| **No Framework** | This is a small, mostly static website |
| **Vanilla JS** | A framework would add extra setup and complexity |
| **Simple Code** | The project does not need it |

> A framework would add extra setup and complexity that the project does not need.

---

## ❌ What I Deliberately Left Out

I deliberately left out these features:

- 👤 Customer Accounts
- 🛒 Shopping Cart
- 💳 Online Payments
- 🗄️ Database

### Why?

- These features would require a **backend** and additional development time
- They were unnecessary for the main purpose of this task
- The main purpose is to let customers **explore cakes and place pre-orders through WhatsApp**

---

## 🛡️ Progressive Enhancement

Another important decision was to use **Progressive Enhancement**.

### Without JavaScript:
- ✅ Essential content remains available
- ✅ Basic WhatsApp ordering still works

### With JavaScript:
- ✅ Customers get category filtering
- ✅ Automatic cake details in WhatsApp messages

> The site works for everyone, but works *better* when JavaScript is available.

---

## ⚡ Performance Decisions

I also avoided heavy libraries and unnecessary visual effects. Instead, I focused on:

- 🖼️ **Image Optimization** — Compressed images for faster loading
- ⚡ **Lazy Loading** — Load images only when needed
- 📱 **Responsive Layouts** — Works on all screen sizes
- 🧹 **Simple Code** — Lightweight and easy to maintain

This improves the experience on **mobile devices and slower internet connections.**

---

## ✅ Summary

| Principle | How We Applied It |
| :--- | :--- |
| **Simple** | No framework, no backend, no extra steps |
| **Mobile-First** | Designed for Instagram visitors on phones |
| **Accessible** | Works without JavaScript |
| **Fast** | Optimized images + lightweight code |

<p align="center">Designed for real customers, not just for a demo.</p>