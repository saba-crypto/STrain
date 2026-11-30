# STrain 🚆

[![Angular](https://img.shields.io/badge/Angular-v22-DD0031?logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![SASS](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)

**STrain** is a fast, modern, and highly scalable train booking frontend application for railway travel in Georgia. Built with **Angular v22**, the project prioritizes cutting-edge Angular features—including fine-grained **Signals**, **Signal Forms**, and **`rxResource`**—to deliver an optimal user experience backed by clean architecture and maintainable code.

---

## 📌 Project Overview

STrain recreates and enhances the real-world railway booking experience ([original reference](https://trains.stepacademy.ge/)). The application connects to a RESTful backend API to provide end-to-end booking workflows:

- **Train Schedule & Station Browsing**: Search train routes, departure/arrival schedules, and stations across Georgia.
- **Interactive Seat Booking**: View train coaches with visual seat layouts, select seats, and manage reservations.
- **Booking Management**: Create, view, update, and cancel passenger bookings.
- **Authentication & User Profiles**: Secure login and registration with stateful session management, toast notifications, and ticket history.

---

## ⚡ Modern Angular & Reactive Architecture

This project is built around the latest patterns in the Angular ecosystem:

- **Signal-First Reactivity**: Prioritizes Angular Signals over Subjects and manual subscriptions for predictable, fine-grained synchronous state and template binding.
- **`rxResource` Integration**: Combines the power of RxJS streams and Angular's resource API to seamlessly project asynchronous HTTP observables into declarative signals.
- **Signal Forms**: Strictly utilizes signal-based form handling for reactive form control and state validation.
- **Smart / Dumb Component Architecture**: Separation between routed page containers (state orchestration and business logic) and reusable presentation components (inputs, outputs, dumb UI).
- **Intelligent Response Caching**: Strategically employs RxJS `shareReplay` for static, read-heavy data (e.g., train station catalogs and line schedules) to avoid redundant network round-trips.

For an in-depth breakdown of design patterns, directory conventions, and coding guidelines, see the [Architecture Documentation](docs/Architecture.md).

---

## 🛠️ Tech Stack & Tooling

### Core Framework & State

- **Framework**: [Angular v22](https://angular.dev/) (Standalone components, modern control flow `@if` / `@for`)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Reactive Programming**: [RxJS](https://rxjs.dev/) & Angular Signals / `rxResource`
- **Styling**: SCSS (variables, mixins, custom utility architecture, desktop-first responsive design down to 340px)

### Development & Tooling

- **Build & CLI**: Angular CLI (`@angular/build`)
- **Unit Testing**: [Vitest](https://vitest.dev/) with JSDOM
- **Code Quality**: Prettier & ESLint
- **Version Control**: Git & GitHub

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.x` or later recommended
- **PNPM**: `v12.23.X` or later (configured with `packageManager: pnpm@12.23.0`)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/STrain.git
   cd STrain
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

### Development Server

Run the development server and automatically open the application in your default browser:

```bash
pnpm start
```

Navigate to `http://localhost:4200/`. The app automatically reloads on source code changes.

### Build

Compile the production-ready build to the `dist/` directory:

```bash
pnpm run build
```

### Testing

Run unit tests via Vitest:

```bash
pnpm test
```

---

## 🎯 Engineering Priorities

1. **User Experience (UX)**: Fast load times, responsive layouts down to mobile screens (340px), and clear, instant feedback via toasts and visual states.
2. **Maintainability & Clean Code**: Clean directory separation, kebab-case styling conventions, and strict adherence to architectural guidelines.
3. **Optimized Performance**: Desktop-first SCSS architecture, efficient change detection with signals, and smart caching for static resources.
