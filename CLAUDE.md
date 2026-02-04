# Kendo ColorPicker Angular Project

## Overview
An Angular application featuring Kendo UI ColorPicker with input fields for HEX and RGB values.

## Tech Stack
- Angular 21
- Kendo Angular Inputs (ColorPicker)
- SCSS for styling
- Kendo Default Theme

## Project Structure
```
src/
├── app/
│   ├── app.ts          # Main component with color picker logic
│   ├── app.html        # Template with ColorPicker and input fields
│   └── app.scss        # Component styles
├── styles.scss         # Global styles with Kendo theme import
├── main.ts             # Bootstrap file
└── index.html          # Entry HTML
```

## Commands
- `npm start` - Start development server (http://localhost:4200)
- `npm run build` - Build for production
- `npm run watch` - Build and watch for changes

## Features
- Kendo ColorPicker with gradient and palette views
- HEX input field with validation
- RGB input field with validation
- Live color preview
- Format toggle (HEX/RGBA)
- Bi-directional sync between picker and inputs

## Key Files
- `src/app/app.ts:24` - Color change handler
- `src/app/app.ts:41` - HEX input change handler
- `src/app/app.ts:49` - RGB input change handler
