# Will You Be My Valentine? 💝

A production-ready, interactive Valentine's Day webpage built with Next.js, TypeScript, and TailwindCSS.

## Features

- **Main Page**: Displays "Will You Be My Valentine?" with two buttons (Yes and No)
- **Interactive No Button**: Moves to random positions on hover, making it nearly impossible to click
- **Smooth Animations**: All interactions use smooth CSS transitions
- **Yes Response Page**: Full-screen celebration with:
  - "I Love You ❤️" message
  - Floating hearts animation
  - Confetti explosion
  - Fade-in effects

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- TailwindCSS
- canvas-confetti for confetti effects

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Deployment

This app is ready for deployment to Vercel, Netlify, or any platform that supports Next.js:

```bash
npm run build
```

The build output will be optimized and ready for production.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page with Yes/No buttons
│   ├── globals.css      # Global styles
│   └── yes/
│       └── page.tsx     # Yes response page with animations
├── tailwind.config.ts   # TailwindCSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Project dependencies
```

## How It Works

### Main Page (app/page.tsx)
- Displays the Valentine's question with two buttons
- No button uses `onMouseEnter` and `onTouchStart` events to detect hover/touch
- Calculates random positions within viewport bounds
- Smoothly transitions to new positions using CSS transitions
- Yes button navigates to the celebration page

### Yes Page (app/yes/page.tsx)
- Triggers confetti animation on mount using canvas-confetti
- Displays floating hearts at random positions with staggered animations
- Shows "I Love You ❤️" message with fade-in effect
- Includes button to return to main page

## Customization

### Colors
Edit the gradient colors in `app/page.tsx` and `app/yes/page.tsx`:
```tsx
className="bg-gradient-to-br from-pink-200 via-pink-300 to-red-300"
```

### Animation Duration
Adjust timing in `tailwind.config.ts`:
```ts
animation: {
  'float': 'float 3s ease-in-out infinite',
  'fadeIn': 'fadeIn 1s ease-in forwards',
}
```

### Confetti Settings
Modify confetti behavior in `app/yes/page.tsx`:
```tsx
const duration = 5000; // Duration in milliseconds
const particleCount = 50; // Number of particles
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT
