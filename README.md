# Ambient Street - Photographer Portfolio

A modern, animated portfolio website for a photographer built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, vibrant design with custom color palette
- ✨ Smooth animations including ghosting effect on photographer image
- 📱 Fully responsive design for all screen sizes
- 🚀 Optimized for performance with Vite
- 🎯 TypeScript for type safety

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Vercel** - Hosting (configured)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

This project is configured for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect the Vite configuration
4. Deploy!

Alternatively, you can use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
├── src/
│   ├── components/
│   │   └── HeroSection.tsx    # Main hero section component
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles and animations
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vercel.json                 # Vercel deployment config
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

- `lime-bright`: #DFFF00
- `green-dark`: #1A2B2B
- `green-light`: #A0FF00

### Photographer Image

Replace the Unsplash image URL in `HeroSection.tsx` with your own photographer image. Make sure to update all instances (main image + ghost layers).

## License

MIT

