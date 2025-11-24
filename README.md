
# Joseph Zhang Portfolio

This is a modern personal portfolio site built with Next.js 16, Tailwind CSS, and TypeScript. It features a Bento Grid layout, dark mode, and a professional, recruiter-friendly design.

## Features
- Bento Grid layout with project cards
- Responsive dark mode design
- Tech stack and education cards
- Hero section with status line
- Easy to customize content

## Getting Started

1. **Install dependencies:**
	```bash
	npm install
	```

2. **Run the development server:**
	```bash
	npm run dev
	```
	Open [http://localhost:3000](http://localhost:3000) to view your site.

3. **Customize your content:**
	- Edit `app/page.tsx` to update your name, status, tech stack, education, and projects.
	- Update your profile photo by replacing `public/profile.jpg`.
	- Adjust styles in `app/globals.css` as needed.

## Deployment

To deploy on GitHub Pages:
1. Export the site as static HTML:
	```bash
	npm run build
	npm run export
	```
2. Upload the contents of the `out` directory to your GitHub Pages repository.

## License

MIT


## Your "Cheat Sheet" for Future Updates

Whenever you change your portfolio (e.g., add a new project next month), just follow this 3-step loop:

### 1. Edit & Test
- Make changes in VS Code.
- Test with `npm run dev`.
- Save Source: `git add .` → `git commit` → `git push` (to my-portfolio).

### 2. Build
- Run: `npm run build`
- (This updates the `out` folder).

### 3. Deploy
- Copy the contents of `out` into your `ta1cy.github.io` folder.
- Push that folder to GitHub.
