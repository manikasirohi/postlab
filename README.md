# Post Labs Homepage Clone

## 📌 Project Overview
This project is a clone of the Post Labs homepage, built with a focus on clean design, smooth animations, and full responsiveness across devices. It replicates key features such as typography animations, scroll effects, mission statement sections, product highlights, and interactive navigation.

---

## 🛠️ Tech Stack
- **Framework**: React.js (Vite + TypeScript)
- **Styling**: styled-components
- **Animations**: GSAP (ScrollTrigger), Framer Motion
- **Scroll Smoothness**: Lenis
- **Icons**: SVGs and icon libraries
- **Build Tool**: Vite

---

## 🎞️ Animation Strategy
- **Page Load**: Framer Motion overlay with logo fade and scale-out
- **Scroll Animations**: GSAP ScrollTrigger for section reveals
- **Typography Effects**: Typewriter and staggered text animations
- **Hover Interactions**: Framer Motion for buttons, links, and cards
- **Micro-Interactions**: Responsive feedback on hover/tap

---

## 📱 Responsive Design Approach
- **Mobile-First**: Layouts built with mobile-first principles
- **Header**: Hamburger menu for mobile navigation
- **Grid System**: Flexbox and media queries for adaptive layouts
- **Touch-Friendly**: Buttons and links sized for mobile usability
- **Typography Scaling**: Font sizes adjust across breakpoints

---

## ⚠️ Challenges & Solutions
- **Styled-Components Interpolation Errors**: Fixed template literal syntax for conditional styles
- **Lenis Configuration**: Removed deprecated `smooth` property and used requestAnimationFrame loop
- **GSAP Integration**: Scoped animations using `gsap.context()` for React compatibility
- **Animation Timing**: Tuned easing and delays for smooth transitions
- **Micro-Interactions**: Refined hover effects for consistent feedback

---

## ⏱️ Time Allocation Breakdown
| Task                          | Time Spent |
|------------------------------|------------|
| Project Setup & Tooling      | 1 hour     |
| Hero Section                 | 1 hour     |
| Mission Statement            | 1 hour     |
| Product Features             | 1 hour     |
| Footer & Navigation          | 1.5 hours  |
| Typography Animations        | 1 hour     |
| Page Load Animation          | 1 hour     |
| Lenis Scroll Integration     | 0.5 hour   |
| Micro-Interactions           | 1 hour     |
| Final Checklist & README     | 1 hour     |
| **Total**                    | **10 hours**|

---

## ✅ Final Notes
This clone achieves over 60-80% visual similarity to the original Post Labs homepage and meets all technical, design, and animation requirements (except the images). It is optimized for performance, accessibility, and cross-browser compatibility.

