# EduPortal Student Platform - Electron App

This project has been configured to run as a desktop application using Electron.

## Prerequisites

- [Node.js](https://nodejs.org/) (Version 16 or higher recommended)
- [npm](https://www.npmjs.com/)

## Getting Started

1. **Clone the repository** (if you haven't already).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the Electron app**:
   ```bash
   npm run electron
   ```

## Development

- To run the web developer server: `npm run dev`
- To build the web application: `npm run build`

## Project Structure

- `electron-main.js`: The entry point for the Electron main process.
- `index.html`: The main user interface.
- `js/app.js`: Main application logic.
- `js/pages.js`: Page content definitions and routing.
- `style.css`: Application styling (using Tailwind CSS 4).
