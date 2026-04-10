**Here's a complete, in-depth README.md** you can copy and paste directly into your repository:

---

# Angular Content Projection Demo

A clean, modern Angular 18+ standalone project built to deeply demonstrate **content projection** (`ng-content`) — one of Angular’s most powerful and often misunderstood features.

This repository shows real-world examples of how to create highly reusable, flexible UI components by letting the **parent component decide the content** while the **child component controls the layout and styling**.

---

## 📋 Table of Contents
- [Overview](#overview)
- [What is Content Projection?](#what-is-content-projection)
- [Project 1 – Notification Banner](#project-1-notification-banner)
- [Project 2 – Profile Card](#project-2-profile-card)
- [Key Concepts Demonstrated](#key-concepts-demonstrated)
- [Folder Structure](#folder-structure)
- [How to Run](#how-to-run)
- [Why This Matters](#why-this-matters)

---

## Overview

This demo contains **two fully functional components** that showcase single-slot and multi-slot content projection:

- **Notification Banner** – single default slot with dynamic styling and dismiss functionality.
- **Profile Card** – three named slots + a catch-all default slot.

Built with **standalone components**, modern Angular best practices, and clean component architecture.

---

## What is Content Projection?

**Content projection** (`<ng-content>`) allows you to insert HTML from a **parent component** into a **child component** at specific locations.

It’s Angular’s way of creating components that behave like real HTML elements (think `<button>`, `<card>`, or `<modal>`), where the consumer provides the inner content while the component handles structure, styling, and behavior.

---

## Project 1 – Notification Banner

**Goal**: Build a reusable notification component where the parent provides the message.

**Features**:
- Single default `<ng-content>` slot
- `@Input() type` (`success` | `warning` | `error`) to change colors and icons
- Dismiss button that hides the banner
- Fully reusable – just drop it in and give it a message

**Example usage**:
```html
<notification-banner type="success">
  Your file was uploaded successfully!
</notification-banner>
```

This teaches **single-slot projection**, `@Input()` customization, and event handling inside reusable components.

---

## Project 2 – Profile Card

**Goal**: Build a card with multiple specific slots for different parts of the UI.

**Features**:
- Three **named slots** using attribute selectors:
  - `[card-avatar]`
  - `[card-info]`
  - `[card-actions]`
- One **default catch-all slot** (`<ng-content></ng-content>`) for extra content (badges, status, etc.)
- Beautiful hover effects and clean styling

**Example usage**:
```html
<profile-card>
  <img card-avatar src="..." />
  
  <div card-info>
    <h3>Sara Chen</h3>
    <p>Frontend Engineer</p>
  </div>
  
  <div card-actions>
    <button>Message</button>
    <button>Follow</button>
  </div>

  <!-- Falls into catch-all slot -->
  <span class="badge">Online</span>
</profile-card>
```

This teaches **multi-slot projection**, attribute-based slot targeting, and flexible fallback content.

---

## Key Concepts Demonstrated

| Concept                    | Used In              | What You Learn |
|---------------------------|----------------------|----------------|
| Single default `<ng-content>` | Notification Banner | Basic projection |
| Named slots with `select`  | Profile Card         | Targeted projection |
| Catch-all default slot     | Profile Card         | Extra content fallback |
| `@Input()` for styling     | Both                 | Dynamic customization |
| Component reusability      | Both                 | Real-world design system patterns |

---

## How to Run

1. Clone the repo
2. Run `npm install`
3. Run `ng serve` or `npm start`
4. Open http://localhost:4200

No additional setup required — it’s a pure standalone Angular app.

---

## Why This Matters

Mastering `ng-content` is essential for building:
- Design systems
- Reusable UI libraries
- Component libraries (like Angular Material)
- Clean, maintainable enterprise applications

Once you understand content projection, your Angular components become dramatically more flexible and powerful.
