# Kenny Lau — Academic Website (No CMS)

A lightweight bilingual academic website built with Next.js. It is designed to be uploaded to GitHub and deployed on Vercel. There is **no Sanity, database, CMS, or external content-management service**.

## Edit website content

You only need to edit these files:

- `content/site.ts` — homepage text, biography, research interests, contact email.
- `content/projects.ts` — research projects.
- `content/publications.ts` — academic publications.
- `public/images/` — images used by the website.
- `public/files/cv.pdf` — your CV PDF (add this file yourself).

English and Traditional Chinese text are stored together in the content files. For each project or publication, add both language fields if you want both translations to appear.

## Run on your computer (optional)

Install Node.js LTS, then open this folder in Terminal:

```bash
npm install
npm run dev
```

Open http://localhost:3000

- English: http://localhost:3000/en
- 繁體中文: http://localhost:3000/zh

## Upload to GitHub

1. Create a new empty repository on GitHub.
2. Extract this ZIP file.
3. Upload the contents of the `kenny-academic-website-simple` folder to the repository (the `package.json` should be at the repository root).
4. Commit the files to the `main` branch.

Or use Git from the project folder:

```bash
git init
git add .
git commit -m "Initial academic website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example GitHub URL with your own repository URL.

## Deploy to Vercel

1. Sign in to https://vercel.com/
2. Choose **Add New → Project**.
3. Import the GitHub repository you just created.
4. Keep the detected framework as **Next.js**.
5. No environment variables are required.
6. Click **Deploy**.

After deployment, Vercel will provide a website URL. Every time you push a new commit to the connected GitHub branch, Vercel will automatically build and deploy the update.

## Updating the website later

1. Open the GitHub repository.
2. Open the relevant file under `content/`.
3. Click the pencil icon to edit it.
4. Save / commit the changes.
5. Vercel automatically redeploys the website.

For images, upload the image into `public/images/` and refer to it by its path in the relevant page or content. For a CV, upload your PDF as `public/files/cv.pdf`.

## Before going public

Please verify and replace all provisional content:
- Current job title and institution (the old Caltech reference has not been verified)
- Biography and research descriptions
- Project names, roles, dates and links
- Publication records, authorship, journal / conference details and DOI
- Public email address
- CV PDF and profile photograph

The initial research-interest descriptions are starter text, not verified claims about your research record.

## Included routes

- `/en` — English homepage
- `/zh` — Traditional Chinese homepage
- `/en/projects` and `/zh/projects`
- `/en/publications` and `/zh/publications`

This is a static-content Next.js site. Updating the website means editing files and committing changes to GitHub; no separate CMS login is needed.
