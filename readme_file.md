# Keller Williams Southlake Website

A modern, professional website for Keller Williams Southlake built with Next.js 14 and Tailwind CSS, featuring a sleek Apple-inspired design with glassmorphism effects.

## 🚀 Features

- **Modern Design**: Apple-inspired UI with glassmorphism effects and smooth animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Dark Mode**: Professional dark theme with gradient accents
- **SEO Optimized**: Built with Next.js for excellent SEO performance
- **Fast Performance**: Optimized for speed and user experience
- **Accessible**: Following web accessibility best practices

## 📁 Project Structure

```
kw-southlake/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout with navbar and footer
│   │   ├── page.js            # Home page
│   │   ├── about/
│   │   │   └── page.js        # About page
│   │   ├── join/
│   │   │   └── page.js        # Join KWSL page
│   │   ├── blog/
│   │   │   └── page.js        # Blog page
│   │   ├── tools/
│   │   │   └── page.js        # Tools page
│   │   └── globals.css        # Global styles
│   └── components/
│       ├── Navbar.js          # Navigation component
│       ├── Footer.js          # Footer component
│       ├── Hero.js            # Hero section component
│       ├── GlassCard.js       # Reusable glass card component
│       └── AnimatedSection.js # Scroll animation wrapper
├── public/
│   └── images/                # Place your images here
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🛠️ Installation

1. **Clone or download this repository**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 📦 Build for Production

To create a production build:

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors

The main brand colors are defined in `tailwind.config.js`:

- **KW Red**: `#C8102E` (primary brand color)
- **KW Gray**: `#54585A` (secondary color)

You can modify these in the `tailwind.config.js` file.

### Content

- **Home Page**: Edit `src/app/page.js`
- **About Page**: Edit `src/app/about/page.js`
- **Join Page**: Edit `src/app/join/page.js`
- **Blog Page**: Edit `src/app/blog/page.js`
- **Tools Page**: Edit `src/app/tools/page.js`

### Images

Place your images in the `public/images/` directory and reference them using `/images/your-image.jpg`.

### Styling

Global styles are in `src/app/globals.css`. Component-specific styles use Tailwind CSS utility classes.

## 🔧 Technology Stack

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Inter Font**: Google Font

## 📱 Pages Overview

1. **Home**: Hero section, features, testimonials, and call-to-action
2. **About**: Company story, values, timeline, and leadership
3. **Join KWSL**: Career paths, benefits, and application form
4. **Blog**: Articles and insights for real estate professionals
5. **Tools**: Overview of available agent tools and resources

## 🌐 Deployment

This site can be deployed to:

- **Vercel** (recommended for Next.js): Simply connect your GitHub repository
- **Netlify**: Use `npm run build` and deploy the `.next` folder
- **Other platforms**: Any platform that supports Node.js

## 📄 Environment Variables

If you need to add environment variables, create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

## 🤝 Support

For questions or issues, please contact your development team or refer to:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📝 License

This project is proprietary and confidential. All rights reserved by Keller Williams Southlake.

---

**Built with ❤️ for Keller Williams Southlake**