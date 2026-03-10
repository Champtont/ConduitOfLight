# Conduit of Light

Conduit of Light is a single-page React exhibition and portfolio site for artist **Courtney Jaye**. The project presents a dark, immersive gallery experience with a stylized hero section, featured works, artist bio, and a commission request form.

The site is designed to feel more like a digital exhibition than a standard portfolio. It uses bold typography, custom visual treatments, and an animated WebGL background to create a moody, high-contrast presentation for the artwork and artist identity.

## What the app does

- Introduces the artist and exhibition identity through a dramatic landing section
- Displays featured artworks from local mock data
- Presents an artist bio and contact details
- Provides a commission/contact form with Redux-managed state
- Renders a custom animated WebGL background behind the content

## Features

- **Hero section** with exhibition branding and artist statement
- **Gallery grid** of selected works
- **Artwork cards** populated from `src/data/artworks.js`
- **Artist bio** section
- **Commission form** with controlled inputs and simulated submission flow
- **Custom WebGL shader background** for atmospheric motion
- **CSS Modules + global theme variables** for styling

## Tech stack

- **React 19** – UI rendering
- **Vite** – dev server and build tooling
- **Redux Toolkit** – application state management
- **React Redux** – Redux bindings for React
- **CSS Modules** – scoped component styling
- **Global CSS** – theme variables, typography, and resets
- **Bootstrap 5** – additional base styling/utilities
- **WebGL** – animated canvas-based background effect
- **ESLint** – linting and code quality checks

## Project structure

```text
src/
  components/
    ArtworkCard/        Reusable artwork display card
    Bio/                Artist biography section
    Button/             Shared button component
    ContactForm/        Commission/contact form
    Gallery/            Featured works listing
    Header/             Top navigation/header area
    Hero/               Landing hero section
    SvgFilters/         SVG-based visual filter definitions
    WebGLBackground/    Full-screen animated background canvas
  data/
    artworks.js         Local artwork dataset
  store/
    slices/             Redux slices for contact/cart state
  styles/
    globals.css         Global theme tokens and shared styles
  views/
    HomeView.jsx        Main single-page layout
```

## Getting started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Available scripts

- `npm run dev` – start the Vite development server
- `npm run build` – create a production build
- `npm run preview` – preview the production build locally
- `npm run lint` – run ESLint across the project

## Current status and limitations

- Artwork content is currently sourced from a local static data file
- The commission form simulates async submission and is not yet connected to a backend
- Some files from the original Vite starter setup may still exist and can be cleaned up further

## Possible next improvements

- Connect the commission form to a real API or email service
- Replace placeholder/mock artwork data with a CMS or admin-managed source
- Add detailed artwork pages or modal views
- Improve accessibility and responsive polish across all sections
- Remove leftover starter styles and unused template code
