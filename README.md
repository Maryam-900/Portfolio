# Portfolio Website - Alishba Iqbal

A modern, interactive personal portfolio website showcasing skills, projects, and experience with immersive 3D elements and animations.

![Portfolio Preview](https://portfolio-iota-eight-92.vercel.app/)

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [3D Animations](#3d-animations)
- [Styling and Design](#styling-and-design)
- [Navigation and Layout](#navigation-and-layout)
- [Responsive Design](#responsive-design)
- [Performance and Optimization](#performance-and-optimization)
- [Technologies Used](#technologies-used)
- [How to Run Locally](#how-to-run-locally)
- [Detailed Specifications](#detailed-specifications)
- [Contributing](#contributing)
- [License](#license)

## Overview

This is a personal portfolio website showcasing the owner's skills, projects, and experience as a Software Engineering Student. It features a modern, interactive design with heavy emphasis on 3D elements to create an immersive user experience. The site is fully responsive, optimized for performance, and deployed on Vercel for fast loading.

Key themes include technology, creativity, and professionalism, with a dark mode aesthetic punctuated by vibrant accents. The site loads with a smooth intro animation and includes sections for hero, about, skills, projects, experience, education, and contact.

All content is dynamically rendered, with hover effects, scroll-triggered animations, and 3D models that respond to user interactions.

## Features

### Hero Section
- Full-screen landing area with typewriter effect on the name/title
- Professional tagline: "A dedicated software engineer crafting refined digital experiences through elegant code and architectural precision"
- Call-to-action buttons: "EXPLORE WORK" and "DOWNLOAD CV"
- Animated gradient background with particle effects
- Smooth scroll indicators

### About Section
- Personal bio with professional photo/avatar
- Timeline of experience and key achievements
- Expandable cards for detailed information
- Interactive 3D avatar model that animates on scroll

### Skills Section
- Interactive skill bars and icons representing proficiency in languages/tools
- Technologies include: JavaScript, React, Three.js, Next.js, Node.js, and more
- Hovering reveals tooltips with descriptions
- 3D skill icons that spin and morph on interaction

### Projects Section
- Grid layout of project cards with images and descriptions
- Each card includes tech stack and links to live demos/GitHub
- Filtering by category (Web, Mobile, 3D)
- 3D flip animations on hover revealing additional details
- Depth-of-field effects and subtle parallax

### Experience Section
- Professional work history with company details
- Timeline visualization with animations
- Role descriptions and achievements

### Education Section
- Academic background and certifications
- Institution details and dates
- Relevant coursework highlights

### Contact Section
- Contact form with fields for name, email, and message
- Form validation with visual feedback
- Submit animation with success confirmation
- Social media links (GitHub, LinkedIn, etc.)
- Interactive map or location indicator

### Footer
- Links to social profiles
- Copyright information
- "Back to Top" button with smooth scroll
- Additional navigation links

### Additional Features
- **Dark/Light Mode Toggle**: Theme switcher in header with smooth transitions
- **Search Functionality**: Search bar to filter projects or skills
- **Testimonials**: Slider or grid of client testimonials with quotes and avatars
- **Analytics Integration**: Google Analytics for tracking visits
- **SEO Optimization**: Meta tags, structured data, and fast loading for search visibility

## 3D Animations

The site heavily utilizes Three.js for 3D rendering, creating a visually striking experience. All animations are optimized for performance and respond to user interactions like mouse movement, scrolling, and clicks.

### Hero Background Model
- Rotating 3D geometric shape (torus knot or abstract form) floating in background
- Continuous rotation with slight distortion on hover
- Particle effects emanating from the model
- Dynamic lighting that responds to cursor position

### Avatar/Model in About Section
- 3D model or stylized character representing the owner
- Animates on scroll with wave or pose changes
- Real-time shadow simulation with lighting effects
- Smooth transitions between animation states

### Skill Icons
- Each skill represented as a 3D object (cubes, spheres, custom shapes)
- Spins or morphs on hover
- Clicking expands into mini-scene with orbiting elements
- Color-coded by technology category

### Project Cards
- 3D flip animation on hover revealing backside details
- Depth-of-field effects for focus
- Subtle parallax movement based on mouse position
- Smooth transitions between states

### Particle Systems
- Floating particles in hero section that follow mouse cursor
- Starfield background that twinkles and moves
- Interactive particle trails on cursor movement
- Performance-optimized particle rendering

### Scroll-Triggered Animations
- 3D models slide in from off-screen as sections enter viewport
- Rocket model in projects section that "launches" on entry
- Uses ScrollTrigger integrated with Three.js
- Smooth easing and timing functions

### Interactive 3D Scene
- Dedicated full-page canvas for user interaction
- Click to add objects, drag to rotate camera
- Zoom in/out functionality
- Physics-based interactions

### Loading Animation
- 3D loader (spinning cube unfolding) on initial page load
- Progress indicators showing load percentage
- Smooth transition to main content

### Transition Effects
- 3D portals or tunnels between sections
- Warping effects during navigation
- Camera movements for cinematic feel

### Easter Eggs
- Hidden 3D animations triggered by specific actions
- Double-click or keyboard shortcuts reveal surprises
- Flying spaceship or other interactive elements

All 3D elements are rendered in WebGL with fallbacks for devices without support (static images or simplified animations).

## Styling and Design

### Color Scheme
- **Primary Background**: #0a0a0a (dark mode) / #ffffff (light mode)
- **Primary Accent**: #00ff88 (neon green)
- **Secondary Accent**: #ff006e (vibrant pink)
- **Neutral**: #333333 (dark text) / #f0f0f0 (light backgrounds)
- **Error**: #ff4444
- **Muted Text**: #a0a0a0 (gray in dark mode) / #606060 (light mode)

### Typography
- **Primary Font**: Inter (sans-serif) - body text and most headings
- **Secondary Font**: Orbitron (futuristic sans-serif) - hero titles and accents
- **Fallbacks**: Arial, Helvetica, sans-serif

#### Font Sizes (Responsive)
- **Hero Title**: 4rem (desktop), 2.5rem (tablet), 2rem (mobile)
- **Hero Subtitle**: 1.5rem (desktop), 1.25rem (tablet), 1rem (mobile)
- **Section Headings**: 2.5rem (desktop), 2rem (tablet), 1.75rem (mobile)
- **Body Text**: 1rem (desktop), 0.95rem (tablet), 0.9rem (mobile)
- **Button Text**: 1rem (all devices)
- **Footer Text**: 0.875rem

### Layout
- **Flexbox and Grid**: Modern CSS layout techniques
- **Full-width sections** with max-width containers (1200px on desktop)
- **Responsive breakpoints**: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- **Z-index layering**: Header (100), 3D canvases (50), modals (200)

### Buttons and Links
- Rounded corners with subtle shadows
- Hover effects with glow (box-shadow: 0 0 10px rgba(0,255,136,0.5))
- Smooth transitions using cubic-bezier easing
- Scale transform on hover (1.05x)

### Cards and Components
- **Glassmorphism effect**: Semi-transparent backgrounds with blur
- **Borders**: Rounded corners (8px radius) with gradient borders
- **Shadows**: Layered box-shadows for depth (0 4px 20px rgba(0,0,0,0.3))

### Icons
- Custom SVG icons and Lucide React library
- Styled with CSS filters for color shifts
- Consistent sizing (40px for social, 60px for skills)

### Animations (Non-3D)
- **Framer Motion**: Page transitions, fade-ins, micro-interactions
- **GSAP**: Complex timelines and scroll-triggered animations
- **Durations**: 0.3s for most transitions, 0.5s for fade-ins
- **Easing**: cubic-bezier(0.4, 0, 0.2, 1)

### Accessibility
- High contrast ratios (>4.5:1)
- Alt text for all images
- Keyboard navigation support
- ARIA labels for interactive elements
- Color-blind friendly palettes
- Focus outlines (2px #00ff88)

### Custom CSS
- Extensive use of CSS variables for theming
- Tailwind CSS for utility classes
- Custom animations and keyframes
- No external CSS frameworks beyond Tailwind

### Shadows and Depth
- Layered box-shadows for cards and buttons
- Z-index management for proper stacking
- Dynamic shadows via Three.js lighting

## Navigation and Layout

### Header
- Fixed top navbar with logo ("AI" monogram)
- Menu items: Home, About, Skills, Projects, Experience, Education, Contact
- Social icons: GitHub, LinkedIn
- Theme toggle button (sun/moon icon)
- Hamburger menu on mobile with sliding drawer animation

### Footer
- Sticky footer with social links
- Copyright information
- "Back to Top" button (fixed bottom-right, 50px circle)
- Additional navigation links

### Scroll Behavior
- Smooth scrolling with snap-to-section on larger screens
- Scroll progress indicator
- Parallax effects on background elements

### Modals
- Project detail modals with backdrop blur
- Contact confirmation overlays
- Glassmorphism styling

## Responsive Design

### Breakpoints
- **Mobile**: <768px - Single-column stacks, touch-friendly buttons
- **Tablet**: 768-1024px - Two-column grids, hybrid layouts
- **Desktop**: >1024px - Multi-column layouts, full 3D immersion

### Mobile Optimizations
- Stacked layouts for easy scrolling
- Larger touch targets (minimum 44px)
- Reduced 3D complexity (static models instead of interactive)
- Optimized images and lazy loading
- Hamburger menu navigation

### Tablet
- Hybrid layouts with sidebars
- Two-column grids where appropriate
- Side margins at 5%

### Desktop
- Full 3D immersion with high-res models
- Multi-column layouts
- Enhanced hover effects and interactions

## Performance and Optimization

### Loading Speed
- Lazy loading for images and 3D models
- Compressed assets (WebP images, minified JS/CSS)
- Progressive loading for 3D models
- Skeleton loaders for content

### Bundle Size
- Code-splitting with Next.js for faster initial loads
- Tree-shaking to remove unused code
- Dynamic imports for heavy components

### Caching
- Service workers for offline access
- Browser caching strategies
- CDN delivery via Vercel

### Lighthouse Score
- Estimated 90+ for performance
- 90+ for accessibility
- 90+ for SEO
- 90+ for best practices

### Image Optimization
- WebP format with fallbacks
- Responsive images with srcset
- Alt text for all images
- Lazy loading with loading="lazy"

## Technologies Used

### Frontend
- **Next.js** - React framework for production
- **React** - UI library
- **TypeScript** - Type-safe JavaScript

### 3D Graphics
- **Three.js** - 3D rendering library
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **CSS Modules** - Scoped styling
- **CSS Variables** - Dynamic theming

### Animations
- **Framer Motion** - React animation library
- **GSAP** - Professional-grade animation
- **ScrollTrigger** - Scroll-based animations

### Deployment
- **Vercel** - Hosting and deployment platform
- **Git** - Version control

### Other Tools
- **Node.js** - JavaScript runtime
- **Google Fonts** - Typography (Inter, Orbitron)
- **Lucide React** - Icon library
- **Google Analytics** - Website analytics

## How to Run Locally

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Git

### Installation Steps

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## Detailed Specifications

### Typography and Font Details

#### Font Families
- **Primary**: Inter (sans-serif) - Google Fonts
- **Secondary**: Orbitron (futuristic sans-serif) - Accents
- **Fallbacks**: Arial, Helvetica, sans-serif

#### Font Sizes (Responsive, in rem)
- **Hero Title**: 4rem (64px) desktop, 2.5rem (40px) tablet, 2rem (32px) mobile
  - Weight: 700 (bold), Line-height: 1.2
- **Hero Subtitle**: 1.5rem (24px) desktop, 1.25rem (20px) tablet, 1rem (16px) mobile
  - Weight: 400, Line-height: 1.5
- **Section Headings**: 2.5rem (40px) desktop, 2rem (32px) tablet, 1.75rem (28px) mobile
  - Weight: 600, Line-height: 1.3
- **Body Text**: 1rem (16px) desktop, 0.95rem (15px) tablet, 0.9rem (14px) mobile
  - Weight: 400, Line-height: 1.6
- **Button Text**: 1rem (16px) all devices
  - Weight: 500, Uppercase for CTAs
- **Footer Text**: 0.875rem (14px)
  - Weight: 300, Line-height: 1.4

#### Font Colors
- **Primary Text**: #ffffff (dark mode), #000000 (light mode)
- **Accent/Links**: #00ff88 (hover), #ff006e (CTAs)
- **Muted Text**: #a0a0a0 (dark mode), #606060 (light mode)

#### Text Effects
- Subtle text-shadow: `0 0 10px rgba(0,255,136,0.5)` on hero text
- Letter-spacing: 0.05em on headings

### Layout Arrangements and Structure

#### Overall Layout
- CSS Grid: `grid-template-rows: auto 1fr auto`
- Full-width sections (100vw) with max-width containers (1200px)
- Centered via `margin: 0 auto`
- Z-index: Header (100), 3D canvases (50), Modals (200)

#### Header Layout
- Flexbox: `display: flex; justify-content: space-between; align-items: center`
- Logo: Left-aligned, 40px height
- Nav Menu: Center, gap: 2rem (32px)
- Theme Toggle: Right-aligned, 50px width
- Mobile: Hamburger menu with sliding drawer

#### Hero Section Layout
- Flexbox column: `display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh`
- Title: Top, centered
- Subtitle: Below with 1rem margin-top
- Buttons: Row of two, gap: 1rem, 2rem margin-top
- Background: Absolute positioned 3D canvas

#### About Section Layout
- Grid: `display: grid; grid-template-columns: 1fr 1fr` (desktop)
- Photo: 300px width (desktop), full-width (mobile)
- Text: Flex column with bio, timeline, cards
- Spacing: 4rem between items, 2rem padding

#### Skills Section Layout
- Flex wrap: `display: flex; flex-wrap: wrap; justify-content: center; gap: 2rem`
- Each Skill: 60px diameter circle, expands to 80px on hover
- Rows of 4-6 on desktop

#### Projects Section Layout
- CSS Grid: `display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem`
- Each Card: 300px height, image (200px), title, description, buttons
- Filter buttons above grid

#### Contact Section Layout
- Flex column: Form fields stacked (100% width)
- Social Links: Flex row, gap: 1rem, 40px icons
- Validation: Red border (2px, #ff006e) on invalid

#### Footer Layout
- Flex row: `justify-content: space-between; align-items: center`
- Left: Copyright, Right: Social icons
- "Back to Top": Fixed bottom-right (20px), 50px circle

#### Spacing and Margins
- Section Padding: 4rem top/bottom (desktop), 2rem (mobile)
- Element Margins: 1rem between paragraphs, 0.5rem between list items
- Grid Gaps: 2rem for cards, 1rem for buttons

### Cursor Styles and Interactions

- **Default**: Standard arrow (auto)
- **Links/Buttons**: Pointer (hand icon)
- **3D Elements**: Grab (hover), Grabbing (drag/click)
- **Text Inputs**: Text (I-beam)
- **Custom Effects**: Glowing dot (10px, #00ff88) follows mouse with trail particles
- **Hover on Cards**: Cursor scales to 1.2x with glow
- **Disabled**: Not-allowed (circle with line)
- **Animations**: Smooth transitions (0.2s ease)

### Colors, Shadows, and Visual Effects

#### Color Palette
- **Background**: #0a0a0a (dark) / #ffffff (light)
- **Primary Accent**: #00ff88
- **Secondary Accent**: #ff006e
- **Neutral**: #333333 / #f0f0f0
- **Error**: #ff4444

#### Shadows
- **Cards**: `box-shadow: 0 4px 20px rgba(0,0,0,0.3)`
- **Buttons**: `box-shadow: 0 0 10px rgba(0,255,136,0.5)` on hover
- **3D Elements**: Dynamic shadows via Three.js lighting

#### Borders and Outlines
- **Inputs**: 1px solid #a0a0a0, 2px on focus (#00ff88)
- **Cards**: 8px border-radius, no default borders

#### Glassmorphism
- `backdrop-filter: blur(10px)`
- `background: rgba(255,255,255,0.1)`

### Animations and Transitions

#### Durations and Easing
- Most transitions: 0.3s `cubic-bezier(0.4, 0, 0.2, 1)`

#### Micro-Interactions
- **Button Hover**: Scale 1.05x, color shift to #ff006e
- **Scroll Fade-In**: Opacity 0 to 1 over 0.5s, triggered at 80% viewport
- **Typewriter Effect**: 100ms per character, blinking cursor (1s interval)
- **Form Submit**: Button spins 360deg over 1s, success message slides in

#### Framer Motion
- Page transitions with slide (translateX 100% to 0%)
- Stagger for lists (0.1s delay per item)

#### GSAP Timelines
- Skill bars fill from 0% to 100% over 1s on scroll
- Complex sequences for section transitions

### Performance and Accessibility

#### Image Optimization
- Lazy loading with `loading="lazy"`
- WebP format with fallbacks
- Alt text for all images
- Responsive images with srcset

#### Accessibility
- Focus outlines (2px #00ff88)
- ARIA labels (e.g., `aria-label="Toggle theme"`)
- Contrast ratios >4.5:1
- Keyboard navigation support
- Screen reader friendly

#### Loading
- Skeleton loaders (gray placeholders)
- 3D models load progressively
- Loading indicators with progress bars

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ by Alishba Iqbal**

**Live Demo**: [https://portfolio-iota-eight-92.vercel.app/](https://portfolio-iota-eight-92.vercel.app/)

**Contact**: [Your Email] | [GitHub](https://github.com/yourusername) | [LinkedIn](https://linkedin.com/in/yourprofile)
