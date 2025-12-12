# Portfolio Website - Bikram Duwal

A modern, responsive portfolio website showcasing my experience as a Software Engineer specializing in .NET backend development, ASP.NET Core Web API, and Angular. Built with plain HTML, CSS, and JavaScript - no frameworks required.

![Portfolio Preview](images/bikram-duwal.jpg)

---

## 🚀 Features

### Core Functionality
- ✨ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🌓 **Dark/Light Theme Toggle** - Persistent theme preference with localStorage
- 📱 **Mobile Navigation** - Hamburger menu for small screens
- 🎭 **Scroll Reveal Animations** - Smooth fade-in effects as you scroll
- ⚡ **Performance Optimized** - Fast loading with minimal dependencies
- ♿ **Accessible** - WCAG compliant with keyboard navigation and screen reader support

### Design Highlights
- Modern glassmorphism effects
- Smooth transitions and hover states
- Professional typography with Inter font
- Clean card-based layouts
- Sticky navigation bar
- SEO optimized with meta tags

---

## 📋 Sections

1. **Home** - Hero section with professional summary and key highlights
2. **About Me** - Detailed background and expertise
3. **Skills** - Categorized technical skills (Backend, Frontend, Databases, Architecture, Tools)
4. **Experience** - Timeline of professional achievements and responsibilities
5. **Projects** - Showcase of demo projects and practice work
6. **Education** - Academic background and ongoing studies
7. **Career Objective** - Professional goals and focus areas

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom properties (CSS variables), Flexbox, Grid
- **JavaScript (ES6+)** - Vanilla JS, no frameworks

### Key Technologies Used
- **CSS Custom Properties** - For theming (light/dark mode)
- **Intersection Observer API** - For scroll animations
- **localStorage API** - For theme persistence
- **Google Fonts** - Inter font family
- **Media Queries** - Responsive breakpoints

### Browser Support
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📦 Project Structure

```
MyPortfolio/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styles (variables, layout, components, responsive)
├── js/
│   └── main.js             # JavaScript (theme toggle, mobile nav, scroll animations)
├── images/
│   └── bikram-duwal.jpg    # Profile image
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- A local web server (optional, for best experience)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bikramduwal/MyPortfolio.git
   cd MyPortfolio
   ```

2. **Open in browser**
   
   **Option A: Direct file opening**
   ```bash
   # Simply open index.html in your browser
   open index.html  # macOS
   start index.html # Windows
   xdg-open index.html # Linux
   ```

   **Option B: Using a local server (recommended)**
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Using Node.js (http-server)
   npx http-server

   # Using PHP
   php -S localhost:8000

   # Then visit: http://localhost:8000
   ```

3. **Customize content**
   - Update personal information in `index.html`
   - Replace `images/bikram-duwal.jpg` with your photo
   - Modify colors in `css/styles.css` (`:root` variables)
   - Update meta tags and URLs

---

## 🎨 Customization Guide

### Changing Colors

Edit the CSS variables in `css/styles.css`:

```css
:root {
  --bg: #f5f7fb;           /* Background color */
  --surface: #ffffff;       /* Card background */
  --text: #0f172a;         /* Text color */
  --accent: #4f46e5;       /* Primary accent color */
  --accent-2: #22c55e;     /* Secondary accent color */
  /* ... more variables */
}
```

### Changing Fonts

Replace the Google Fonts link in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Then update the font-family in `css/styles.css`:

```css
body {
  font-family: "YourFont", system-ui, -apple-system, sans-serif;
}
```

### Adding New Sections

1. Add HTML section in `index.html`
2. Add navigation link in the navbar
3. Style the section in `css/styles.css`
4. Add `reveal-on-scroll` class for animations

---

## 📱 Responsive Breakpoints

- **Desktop**: > 900px (full horizontal navigation)
- **Tablet**: 640px - 900px (hamburger menu)
- **Mobile**: < 640px (optimized spacing and layout)

---

## ♿ Accessibility Features

- ✅ Semantic HTML5 elements
- ✅ ARIA labels and attributes
- ✅ Keyboard navigation support
- ✅ Focus-visible styles
- ✅ Prefers-reduced-motion support
- ✅ Color contrast compliance (WCAG AA)
- ✅ Alt text for images
- ✅ Screen reader friendly

---

## 🔍 SEO Optimization

- Meta description and keywords
- Open Graph tags for social sharing
- Twitter Card meta tags
- Semantic HTML structure
- Descriptive page title
- Fast loading time
- Mobile-friendly design

---

## 📊 Performance

- **No external dependencies** (except Google Fonts)
- **Minimal JavaScript** - Only ~86 lines
- **CSS optimized** - Single stylesheet
- **Lazy loading** - Images load as needed
- **Efficient animations** - CSS transforms and opacity only

---

## 🧪 Testing Checklist

- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on mobile devices (iOS and Android)
- [ ] Test dark/light theme toggle
- [ ] Test theme persistence (refresh page)
- [ ] Test mobile hamburger menu
- [ ] Test all navigation links
- [ ] Test scroll animations
- [ ] Test keyboard navigation (Tab key)
- [ ] Test print layout (Ctrl+P)
- [ ] Validate HTML (W3C Validator)
- [ ] Check console for errors
- [ ] Test with reduced motion enabled

---

## 🚀 Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select branch (main) and folder (root)
4. Save and wait for deployment
5. Access at `https://bikramduwal.github.io/MyPortfolio`

### Netlify

1. Connect your GitHub repository
2. Build settings: None needed (static site)
3. Deploy
4. Custom domain (optional)

### Vercel

1. Import your GitHub repository
2. Framework Preset: Other
3. Deploy
4. Custom domain (optional)

---

## 🤝 Contributing

This is a personal portfolio project, but suggestions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add some improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 About Me

**Bikram Duwal**  
Software Engineer | .NET Backend Engineer | Angular Developer

- 🔭 7+ years of enterprise software development
- 🎓 MSc in Software Engineering (In Progress) - University of Europe, Potsdam, Germany
- 💼 Specializing in .NET Core, ASP.NET Web API, C#, Angular, and Clean Architecture
- 🌱 Currently learning WebSockets and real-time communication systems

### Connect with Me

- 💼 LinkedIn: [linkedin.com/in/bikram-duwal](https://linkedin.com/in/bikramduwal)
- 🐙 GitHub: [github.com/bikramduwal](https://github.com/bikramduwal)
- 📧 Email: erbikramduwal@gmail.com

---

## 🙏 Acknowledgments

- **Google Fonts** - Inter font family
- **CSS Tricks** - For CSS Grid and Flexbox inspiration
- **MDN Web Docs** - For web standards reference

---

## 📈 Future Enhancements

- [ ] Add contact form with backend integration
- [ ] Add blog section
- [ ] Add project detail pages
- [ ] Integrate with GitHub API for dynamic project listing
- [ ] Add testimonials section
- [ ] Add resume download functionality
- [ ] Add analytics (Google Analytics or similar)
- [ ] Add more interactive animations
- [ ] Add language switcher (multi-language support)

---

## 📞 Support

If you have any questions or need help, feel free to:
- Open an issue on GitHub
- Contact me via email
- Connect on LinkedIn

---

**⭐ If you found this helpful, please consider giving it a star!**

---

*Last Updated: December 2024*

