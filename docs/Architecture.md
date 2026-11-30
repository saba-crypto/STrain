# Project Architecture, Patterns & Conventions

## Overview

**STrain** is a modern train booking frontend application for Georgia railway travel, built with **Angular v22** (originally started in Angular v21). The goal of the project is to recreate the functionality and design of the reference application ([trains.stepacademy.ge](https://trains.stepacademy.ge/)) while adhering to clean architecture, modern Angular reactive paradigms, and strict engineering conventions.

---

## Architectural Principles

1. **Feature-Based Modularity**: Application code is organized into isolated, cohesive domain features alongside centralized `core`, `layout`, and `shared` modules.
2. **Signal-First & Reactive State**: Signals are prioritized for synchronous, UI-driven reactivity and component state. Signal forms are strictly used over reactive or template-driven forms.
3. **RxJS & `rxResource` Integration**: Asynchronous HTTP workflows leverage `HttpClient` and RxJS observables. Where appropriate, `rxResource` bridges observable data streams into signal-based state for clean template consumption.
4. **Smart/Dumb Component Pattern**: Separation of concerns between routed, state-aware container/page components and reusable presentation components.
5. **Clean SCSS Design System**: Centralized design tokens (variables, mixins, typography) with a desktop-first responsive design strategy.

---

## Directory & Folder Structure

```
src/
├── app/
│   ├── core/                  # Singleton services, global interceptors, guards, global models
│   │   ├── guards/            # Route guards (e.g., auth.guard.ts)
│   │   ├── interceptors/      # HTTP interceptors (e.g., auth, credentials)
│   │   ├── models/            # Core system models (e.g., auth.model.ts)
│   │   └── services/          # Singleton application services (e.g., auth, toast)
│   │
│   ├── layout/                # Application-wide shell and layout components
│   │   ├── header/            # Top navigation bar
│   │   ├── footer/            # Page footer
│   │   └── sidebar/           # Navigation sidebar / mobile drawer
│   │
│   ├── shared/                # Cross-feature reusable code and UI components
│   │   ├── models/            # Generic API / data contract models
│   │   ├── styles/            # SCSS design tokens: variables, mixins, typography, resets
│   │   └── ui/                # Dumb, reusable presentation widgets (buttons, toast, etc.)
│   │
│   ├── features/              # Domain-specific functional modules
│   │   ├── auth/              # Authentication feature (login, register)
│   │   ├── booking/           # Ticket booking and seat selection
│   │   ├── home/              # Landing page and search dashboard
│   │   ├── profile/           # User profile and ticket history
│   │   └── train/             # Train scheduling and station information
│   │
│   ├── app.config.ts          # Application providers and configuration
│   ├── app.routes.ts          # Root routing configuration
│   └── app.ts                 # Root application component (runs initializations)
│
├── environments/              # Environment configurations (API endpoints, keys)
│   └── environments.ts
├── styles.scss                # Global stylesheet entry point
└── main.ts                    # Bootstrap entry point
```

### Feature Module Layout

Each feature folder adheres to a predictable internal architecture:

```
features/<feature-name>/
├── pages/ or containers/     # Smart components (routed, stateful, orchestrates services)
├── components/               # Dumb / presentation components (inputs, outputs, purely presentational)
├── services/                 # Feature-specific business logic & API services
├── models/                   # Interfaces and types dedicated to this feature
└── pipes/                    # Feature-specific custom pipes (optional)
```

> [!NOTE]
>
> - **Services are not strictly isolated**: While placed inside a feature directory, feature services can be injected across features when cross-domain coordination is needed.
> - **Pipes & services are optional**: A feature may consist only of components/pages if no dedicated data-fetching or custom transformations are required.

## State Management & Reactivity

### 1. Angular Signals

- **Synchronous & Local State**: Prioritize signals for all synchronous reactive state and UI changes inside components.
- **Authentication State**: Global auth state (`isAuthenticated`) is managed via signals in `AuthService` (`core/services/auth.service.ts`). Components read this signal directly in templates to dynamically render authenticated views.
- **Lifecycle Initialization**: In `app.ts`, the root component constructor executes the authentication `init()` sequence to bootstrap the session state before views render.

### 2. Signal Forms

- **Strict Requirement**: Always use **Signal Forms** exclusively.
- Do not use Angular's traditional Reactive Forms (`FormGroup`, `FormControl`) or Template-Driven Forms (`ngModel`).

### 3. API Communication & Data Streams

- **HttpClient & RxJS**: Always use Angular's `HttpClient` for network requests. Direct `fetch()` or native Promises are disallowed for API communication.
- **Bridging with `rxResource`**: In most data-fetching contexts, leverage Angular's `rxResource` to link Observable streams directly into consumable signals for declarative template binding.
- **Data Caching Strategy**:
  - Use RxJS `shareReplay` to cache responses that represent static or rarely changing data (e.g., station directories, train lines).
  - Example reference: `src/app/features/train/services/train.service.ts`.
  - Dynamic, stateful, or user-specific data (e.g., ticket availability, profile changes) must **never** be cached with `shareReplay`.

---

## HTML & Styling Conventions

### HTML Markup

- **Semantic HTML**: Always use appropriate semantic elements (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`) where applicable.
- **Form & Label Restraint**: Do not use `<form>` or `<label>` tags for non-form UI controls. Reserve them exclusively for real user input forms (e.g., login, registration, search).
- **SVG Icons**: Always use `<svg>` tags for icons. Do not create icons using arbitrary HTML elements, pseudo-elements, or non-SVG drawing techniques.
- **No Inline Styles**: Avoid `style="..."` attributes. Rely on SCSS stylesheets or shared utility classes.

### SCSS & CSS Architecture

- **Kebab-Case Naming**: All markup class names must be formatted in kebab-case (e.g., `ticket-card-header`). Avoid double dashes (`--`) and BEM-style verbosity (e.g., prefer `nav-profile-image` over `header-left-side-container-profile-picture`).
- **Nesting Limit**: Nest SCSS selectors up to a maximum of **4 levels deep**. Excessive nesting degrades selector performance and impedes maintainability.
- **Design Tokens**: Always consume shared SCSS variables and mixins (`src/app/shared/styles/`):
  - `_variables.scss`: Palette colors, spacing, borders, shadows.
  - `_mixins.scss`: Breakpoints, flex/grid helpers, typography presets.
  - `_typography.scss`: Font styles, weights, headings.
  - `_reset.scss` & `_global.scss`: Base normalization and utility classes.
- **Avoid `!important`**: Never use `!important` unless overriding an immutable third-party CSS library rule.

### Responsive Design Strategy

- **Desktop-First Approach**: Write base styles for desktop resolutions, then use max-width media queries for tablet and mobile viewports.
- **Minimum Viewport Guarantee**: Layouts and components must remain fully responsive and visually intact down to **340px** viewport width.
- **No Defensive `overflow: hidden`**: Do not use `overflow: hidden` as a shortcut to mask layout overflow or broken responsiveness. Use it strictly for deliberate UI mechanics (e.g., modals, carousels, intentional clipping).
