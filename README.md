# Academically Global – SWE Assignment

---

## Tech Stack

- **React (Vite)** – Frontend library for building user interfaces  
- **TailwindCSS** – Utility-first CSS framework for styling and responsiveness  
- **Framer Motion** – React animation library for smooth motion effects  
- **pnpm** – Fast, disk-space-efficient package manager  

---

## Project Setup

Follow the steps below to set up and run the project locally.

### Prerequisites

Ensure the following are installed on your system:  
- Node.js (v20 or above recommended)  
- pnpm (preferred package manager)  

### Setup Steps

1. Clone the repository  
   ```bash
   git clone <repository-url>
   cd academically-assignment
2. Clone the repository  
   ```bash
   pnpm dev
3. Clone the repository  
   ```bash
   pnpm build
 
 ---
## Folder Structure
```
src/
│
├── assets/                 
│   ├── step1.png
│   ├── step2.png
│   └── step3.png
│
├── components/
│   └── Card/
│       ├── Card.tsx        
│       └── card-data.ts    
│
├── constants/
│   └── index.ts          
│
├── App.tsx                 
├── App.css                 

```
---
 ## Component Overview
 
 ### Card.tsx

   - Implements the core animation logic for stacked cards using Framer Motion
  - Utilizes:
      - useRef and useScroll to track scroll position within a section
      - useTransform to animate Y-axis movement of cards as the user scrolls
      - Dynamically renders card details from card-data.ts
- Each card includes:
    - Title
    - Subtitle
    - Associated Image
 
 ---
## App.tsx

- Serves as the main entry component of the application

- Displays the project title

- Renders the Card component within the main layout

---
## Responsiveness & Animations
### Responsiveness

- Managed using TailwindCSS breakpoint utilities (sm, md, lg, xl)

- The layout adapts across different screen sizes, maintaining consistent visual hierarchy and spacing

- Card sections switch from vertical stacking on smaller screens to a horizontal layout on larger displays

### Animations

- Achieved through Framer Motion using scroll-based animations

- Animation is driven by scrollYProgress to create a smooth parallax-like effect

- Custom easing and tween transitions ensure fluid card movement and visual depth
