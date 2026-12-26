# Burhan Bhat: portfolio (React + Vite)

## Deploy on Render
1. Push this folder to a GitHub repository (the files, not the zip).
2. In Render choose **New > Blueprint** and select the repository. `render.yaml` does the rest.

Prefer **New > Static Site**? Use build command `npm ci && npm run build`, publish directory `dist`.

## Run on your computer (Node 20 or newer)
    npm install
    npm run dev
    npm run build

## Pages
Home, About, Work, six project pages, Experience, Services and skills, Contact, and a not-found page.

## Edit
- Text, projects, skills and experience: `src/data.js`
- Colours and layout: `src/styles.css`
- CV: `public/Burhan_Bhat_Resume.pdf`
- A new project also needs artwork in `public/art/` and an entry in the `extra` list in `src/data.js`.

## Images
The 3D illustrations in `public/art/` were rendered for this site and ship with it. They are
illustrations, not screenshots of real projects. Some photos load from Unsplash on top of them;
if a photo can't load, the illustration stays. Replace any of them with your own screenshots.

The contact form opens the visitor's email app; no server is needed.
