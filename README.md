# Git Panic Website

A modern, beautiful website for Git Panic showcasing all three repositories:
- VS Code Extension
- CLI Tool
- Homebrew Formula

## Features

- 🎨 Modern design inspired by tuck.sh and Cursor.com
- 🖥️ Interactive terminal component with GitPanic commands
- 🌓 Dark/Light theme support
- 📱 Fully responsive
- ⚡ Built with Next.js 16 and React 19
- 🎯 TypeScript for type safety

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Structure

```
gitpanic-website/
├── app/
│   ├── components/
│   │   ├── Terminal.tsx          # Interactive terminal component
│   │   ├── FeatureShowcase.tsx    # Feature showcase sections
│   │   ├── CopyButton.tsx         # Copy to clipboard button
│   │   ├── ThemeProvider.tsx       # Theme context provider
│   │   └── ThemeToggle.tsx        # Theme switcher
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page
├── public/                        # Static assets
└── package.json
```

## Components

### Terminal Component
Interactive terminal emulator that demonstrates GitPanic CLI commands with:
- Typing animations
- Command execution
- Scroll-triggered animations
- Draggable/resizable window (when not static)

### FeatureShowcase Component
Two-column layout showcasing features with terminal demos:
- Text content on one side
- Terminal demo on the other
- Reversible layout option
- Optional background images

## Deployment

The website can be deployed to:
- Vercel (recommended)
- Netlify
- Any static hosting service

## License

MIT License - see LICENSE file for details
