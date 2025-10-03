# PixelBloomWeb - Sumit Kumar's Portfolio

> Crafting Digital Experiences that Bloom with Creativity

A modern, responsive portfolio website built with React and Vite, showcasing web development projects and skills.

![PixelBloomWeb](https://img.shields.io/badge/Status-Live-brightgreen)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Vite](https://img.shields.io/badge/Vite-7.1.7-purple)

## 🚀 Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Responsive**: Optimized for all device sizes
- **Interactive Contact Form**: Integrated with Formspree
- **Performance Optimized**: Built with Vite for fast loading
- **SEO Friendly**: Proper meta tags and structure
- **Accessible**: WCAG compliant design

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: CSS3 with custom properties
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: Formspree
- **Deployment**: Vercel

## 📁 Project Structure

```
pixelbloomweb/
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navigation.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/pixelbloomweb.git
cd pixelbloomweb
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📧 Contact Form Setup

The contact form is integrated with Formspree. To set up your own:

1. Sign up at [Formspree](https://formspree.io/)
2. Create a new form and get your form ID
3. Update the form action in `Footer.jsx` and `Contact.jsx`:
   ```javascript
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically deploy on every push to main branch

### Other Platforms

This project can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## 🔧 Customization

### Colors & Theming

Update CSS custom properties in `src/index.css`:

```css
:root {
  --primary-color: #your-color;
  --accent-color: #your-accent;
  /* ... */
}
```

### Content

- Update personal information in each component
- Replace project data in `Projects.jsx`
- Modify skills in `Skills.jsx`
- Update social links in `Footer.jsx`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Sumit Kumar**
- Website: [PixelBloomWeb](https://pixelbloomweb.vercel.app)
- Email: pixelbloomweb07@gmail.com
- Instagram: [@sumit.pixelbloom.web07](https://instagram.com/sumit.pixelbloom.web07)
- WhatsApp: [+91 9258673680](https://wa.me/919258673680)

---

⭐ Star this repository if you found it helpful!
