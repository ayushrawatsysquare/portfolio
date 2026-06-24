**Role & Goal:**
You are an expert Frontend Architect and UI/UX Designer. I want you to build a premium, astonishingly beautiful single-page developer portfolio for me.

**Tech Stack:**
- React (Vite)
- Tailwind CSS (for premium styling)
- GSAP (for buttery smooth animations and text reveals)
- Lucide React (for crisp icons)

**Input Context:**
I have attached my resume to this chat. Please extract my name, summary, skills, work experience, and projects from it to populate the content of the website. 

**Design & Aesthetic Guidelines:**
- **Vibe:** Premium, modern, state-of-the-art. Think Apple or Vercel landing pages.
- **Theme:** Deep dark mode (slate/zinc/black) with vibrant, glowing accent colors (e.g., neon purple, emerald, or rose).
- **UI Elements:** Use glassmorphism (translucent backgrounds with blur), subtle gradients, and clean typography (Inter or modern sans-serif).
- **Do NOT use generic templates.** Make it look expensive.

**Required Sections:**
1. **Hero Section:** Full viewport height. Needs a massive, bold introduction. 
   - **Animation:** Use GSAP to create a stunning "text reveal" animation when the page loads (staggered letters or lines sliding up from invisibility).
2. **About / Experience:** A clean timeline or bento-box grid of my work history.
3. **Skills:** A visually appealing showcase of my tech stack (using pills/badges with hover effects).
4. **Contact:** A simple, stylish footer with links to my GitHub, LinkedIn, and Email.

**Execution Steps (Do this step-by-step):**
1. Install necessary dependencies (tailwindcss, gsap, lucide-react).
2. Setup the Tailwind config and global CSS.
3. Build the components iteratively.
4. Integrate GSAP animations.
5. Once everything looks perfect and works locally, help me configure the `gh-pages` npm package and write a `deploy` script in `package.json` so I can host this live on GitHub Pages immediately.

Let's begin. Ask me if you need clarification on any of the resume extraction, otherwise start scaffolding!
