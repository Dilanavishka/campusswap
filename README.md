# CampusSwap - Your Campus, Your Marketplace

CampusSwap is a campus-only second-hand marketplace web prototype built for university students. It helps students buy and sell used textbooks, past papers, calculators, lab gear, and hostel items safely within the campus community.

**Live Demo:** https://dilanavishka.github.io/campusswap/

## Problem
Students often buy new textbooks, lab coats, and equipment that they only use for one semester. Meanwhile, seniors struggle to sell their old items in busy WhatsApp groups where posts get buried quickly.

## Solution
CampusSwap provides one simple online platform where verified university students can search items by course code or faculty, post ads for free, contact sellers on WhatsApp, and meet on campus for cash handover.

## Vision & Mission
- **Vision:** To be the go-to student marketplace across Sri Lankan campuses.
- **Mission:** To make student life cheaper and greener by helping students reuse what others no longer need, through a safe and easy online marketplace.

## Key Features
- **Student Verification:** Registration restricted to valid `@std.sab.ac.lk` university emails.
- **Search & Filters:** Search by title or course code (e.g., `IS1101`) and filter by category, faculty, condition, and price range.
- **Post & Manage Ads:** Upload a photo (auto-resized), publish listings, mark items as sold, or delete ads.
- **Safe Local Handover:** Direct WhatsApp contact button to arrange on-campus inspection and cash payment.
- **Revenue Model (Demo):** Standard ads are free, with an optional **Featured Ad (Rs. 150)** checkbox to pin listings at the top.

## Technologies Used
- HTML5 & CSS3 (Responsive layout)
- Vanilla JavaScript (ES6)
- Browser `localStorage` (Prototype data storage for listings, accounts, and reports)
- Font Awesome & Google Fonts (`DM Sans`)
- Hosted on GitHub Pages

## Project Structure
```text
├── index.html        # Browse listings, search, filters, and about section
├── item.html         # Single item details, WhatsApp contact, and ad management
├── post.html         # Form to publish a new ad
├── login.html        # Student login and registration (@std.sab.ac.lk)
├── style.css         # Stylesheet
├── js/
│   └── app.js        # Application logic and localStorage handling
└── assets/
    └── logo.png      # CampusSwap logo
```

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` in any web browser.