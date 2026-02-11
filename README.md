# My Smart Tracker for Placement

## 📌 Project Documentation

My Smart Tracker for Placement is a **frontend-based web application** that helps students and job seekers **track placement and internship applications** in an organized way. The project is built using **HTML, CSS, and Vanilla JavaScript**, with **localStorage** used to persist data in the browser.

---

## 🎯 Project Objective

The main goal of this project is to:

* Track multiple job/placement applications
* Know the current stage of each application
* View overall progress through a summary dashboard
* Keep data safe even after page refresh

---

## 🛠️ Technologies Used

* **HTML5** – Page structure and layout
* **CSS3** – Styling, layout, and visual indicators
* **JavaScript (ES6)** – Logic, DOM manipulation, and data handling
* **localStorage** – Browser-based persistent storage

---

## ✨ Features

* ➕ Add new job / placement applications
* 📋 Display applications in a dynamic table
* 🗑️ Delete applications
* 📊 Summary section showing:

  * Total Applications
  * Total Interviews
  * Total Offers
  * Total Rejections
* 💾 Data persistence using `localStorage`
* 🎨 Color-coded badges for Stage and Result
* 📅 Applied date defaults to current date
* 🧪 Dummy data shown on first load

---

## 📂 Project Structure

```
My-smart-tracker-for-placement/
│
├── index.html      # HTML structure
├── style.css       # CSS styling
├── script.js       # JavaScript logic
├── README.md       # Project documentation
```

---

🔷 PROJECT WORKING STRUCTURE (DIAGRAM)

┌──────────────┐
│   User UI    │
│ (HTML Form)  │
└──────┬───────┘
       │  (Submit Application)
       ▼
┌────────────────────┐
│ JavaScript Logic   │
│  - Validation      │
│  - Create Object   │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ Applications Array │
│  (In-Memory State) │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│  localStorage      │
│ (Persistent Data)  │
└──────┬─────────────┘
       │
       ▼
┌────────────────────┐
│ Render UI          │
│ - Table Update     │
│ - Summary Update   │
└────────────────────┘


2️⃣ Event Handling (JavaScript)

Form Submit
 ↓
submit event
 ↓
e.preventDefault()


## 🧱 HTML Overview

* Form section to enter:

  * Company Name
  * Role
  * Stage (Applied, OA, Interview, Offer, Rejected)
  * Result (Pending, Cleared, Rejected)
  * Applied Date
* Table to display all applications
* Summary cards to show application statistics

---

## 🎨 CSS Overview

* Clean and simple UI design
* Color-coded **Stage Badges**:

  * Applied – Blue
  * Online Assessment – Purple
  * Interview – Yellow
  * Offer – Green
  * Rejected – Red
* Color-coded **Result Badges**:

  * Pending – Gray
  * Cleared – Green
  * Rejected – Red
* Styled buttons and table for better user experience

---

## 🧠 JavaScript Overview

* Uses an array to store all application data
* Handles form submission and validation
* Dynamically updates the table using DOM manipulation
* Implements CRUD operations (Create, Read, Delete)
* Stores and retrieves data using `localStorage`
* Updates summary statistics in real time

---

## ▶️ How to Run the Project
        ┌───────────┐
        │   HTML    │
        │ (UI/Form) │
        └─────┬─────┘
              │
              ▼
        ┌───────────┐
        │ JavaScript│
        │  Logic    │
        └─────┬─────┘
              │
     ┌────────▼────────┐
     │ applications[]  │
     │ (Array State)   │
     └────────┬────────┘
              │
      ┌───────▼────────┐
      │ localStorage   │
      │ (Persistence)  │
      └───────┬────────┘
              │
        ┌─────▼─────┐
        │ Render UI │
        │ Table +   │
        │ Summary   │
        └───────────┘


1. Clone the repository:

```bash
git clone https://github.com/sachin-gautam-12/My-smart-tracker-for-placement.git
```

2. Open `index.html` in any modern web browser

✅ No installation or backend server required

---

## 🎓 Use Case

* College placement tracking
* Internship application management
* Personal job application organizer

---

## 🔮 Future Improvements

* Edit application feature
* Search and filter options
* Export data to Excel or PDF
* React-based version of the project

---

## 👨‍💻 Author

**Sachin Kumar singh**
GitHub: [https://github.com/sachin-gautam-12](https://github.com/sachin-gautam-12)

---

## ⭐ Conclusion

This project demonstrates **strong frontend fundamentals**, including DOM manipulation, event handling, data persistence, and clean UI design. It is suitable for **viva, interviews, and portfolio showcase**.
