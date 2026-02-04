# 🎬 GSAP Animation Portfolio

An interactive scroll-based animation portfolio built with Angular 19 and GSAP (GreenSock Animation Platform). Features smooth parallax effects, scroll-triggered animations, and responsive design.

![Angular](https://img.shields.io/badge/Angular-19.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.12.5-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

## 🌟 Demo

**Live Demo:** [https://snazzy-truffle-1b6dd9.netlify.app/](https://snazzy-truffle-1b6dd9.netlify.app/)

## ✨ Features

- **Scroll-Triggered Animations**: Smooth animations triggered by scroll position using GSAP ScrollTrigger
- **Parallax Effects**: 3D parallax scrolling with depth and scale transformations
- **Responsive Design**: Optimized animations for both mobile and desktop devices
- **SVG Filters**: Custom SVG filters for rough border effects
- **Performance Optimized**: GPU-accelerated animations using `force3D`
- **Standalone Components**: Built with Angular 19's standalone component architecture

## 🛠️ Technologies Used

- **Angular 19.2** - Modern web framework
- **GSAP 3.12.5** - Professional-grade animation library
- **ScrollTrigger** - GSAP plugin for scroll-based animations
- **SCSS** - Enhanced CSS with variables and nesting
- **TypeScript 5.7** - Type-safe JavaScript

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Steps

1. Clone the repository:
```bash
git clone https://github.com/kyrillosibrahim/REad_dead.git
cd REad_dead
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm run watch` | Build and watch for changes |
| `npm test` | Run unit tests |

## 📱 Responsive Breakpoints

The animation adapts to different screen sizes:

- **Mobile**: ≤ 768px
  - Scale start: 1.2
  - Scroll distance: 800vh
  - Z-depth: -150

- **Desktop**: > 768px
  - Scale start: 1.5
  - Scroll distance: 1500vh
  - Z-depth: -300

## 🎨 Animation Details

### Timeline Structure

1. **Initial State**: Text "Kyrillos Ibrahim" with scaled image
2. **Scroll Progress**: Image scales down with parallax effect
3. **Final State**: "RED DEAD REDEMPTION" text appears with color transition

### Key Animation Properties

- Smooth scrubbing with `scrub: 1.5`
- Section pinning during scroll
- Opacity transitions
- Scale transformations
- 3D perspective effects

## 📁 Project Structure

```
src/
├── app/
│   ├── app.component.ts       # Main component with GSAP logic
│   ├── app.component.html     # Template with SVG filters
│   └── app.component.scss     # Styling
├── assets/
│   └── home.png              # Main image asset
├── styles.scss               # Global styles
└── main.ts                   # Application entry point
```

## 🎯 Key Code Highlights

### GSAP ScrollTrigger Setup

```typescript
gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: this.cont.nativeElement,
    start: "top top",
    end: "1500vh",
    scrub: 1.5,
    pin: true
  }
});
```

### Responsive Animation Values

```typescript
const isMobile = window.innerWidth <= 768;
const scaleStart = isMobile ? 1.2 : 1.5;
const endDistance = isMobile ? "800vh" : "1500vh";
```

## 🌐 Deployment

This project is deployed on Netlify. To deploy your own version:

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist/gsap-animation` folder to your hosting platform

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Kyrillos Ibrahim**

- GitHub: [@kyrillosibrahim](https://github.com/kyrillosibrahim)
- Portfolio: [https://snazzy-truffle-1b6dd9.netlify.app/](https://snazzy-truffle-1b6dd9.netlify.app/)

## 🙏 Acknowledgments

- [GSAP](https://greensock.com/gsap/) - Amazing animation library
- [Angular](https://angular.io/) - Powerful web framework
- Inspired by modern scroll-based storytelling websites

---

⭐ If you like this project, please give it a star on GitHub!
