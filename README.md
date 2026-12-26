# Taekwondo Universe

## Run it on your computer
1. Install Node.js (LTS) from https://nodejs.org
2. Unzip, then open a terminal in the `taekwondo-universe` folder
3. `npm install`
4. `npm run dev` and open the address shown (usually http://localhost:5173)

`npm run build` creates the finished site in `dist/`. `npm run preview` shows it.
Do not double-click index.html; use the commands above.

## Folders
- `src/data/content.ts` all text, your details, belts, weights, quiz
- `src/components` reusable pieces
- `src/pages/widgets.tsx` interactive tools
- `src/App.tsx` navigation and page layout
- `public/images` your photos

## Your photos
Put these in `public/images` (names must match exactly):
- `profile.jpg` your photo
- `certificate-1.jpg`, `certificate-2.jpg`, `competition-1.jpg`
- `hero.jpg` optional homepage background (your own or licensed)

For more certificates, add the file and add its path to `gallery` in `content.ts`.
Hide ID numbers, birth date and address on certificates before publishing.

## Edit information
Change text inside the quotes in `src/data/content.ts`, save, and the page updates.

## Free hosting
- Netlify: run `npm run build`, then drag the `dist` folder to https://app.netlify.com/drop
- Vercel or GitHub: upload the project to GitHub, import it at https://vercel.com (build `npm run build`, output `dist`)

## Check before presenting
- Weight and age data: WT Competition Rules in force 1 June 2026 (checked against a copy hosted by the Danish federation)
- Verify Poomsae judge numbers, history dates, belt meanings and Poomsae event details with official sources
