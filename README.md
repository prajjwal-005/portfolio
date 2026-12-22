# Prajjwal Mishra: portfolio (bento)

A one-page portfolio built with Next.js, React and Tailwind CSS, exported as plain static files.
The top is a bento grid: your intro, Figure 1 (one login request through FlowBoard, printed
step by step) and four quick facts. Below it, the two projects read as case studies with figures.
It's laid out for phones first. Design decisions and colour tokens are in DESIGN.md.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000 while you edit
npm run build    # writes the finished site to out/
```

## Where to change things

- `src/config/site.ts`: email, GitHub, LinkedIn, the site's address, your LeetCode link and your
  resume's Google Drive link. Set the Drive file to "Anyone with the link" first. Empty links stay hidden.
- `src/app/opengraph-image.png`: the picture LinkedIn and WhatsApp show when someone shares your link.
  On Vercel it works by itself. Anywhere else, fill in `url` in `src/config/site.ts`.
- `src/data/rbac.ts`: Figure 4's allowed or 403 grid, copied from FlowBoard's tests/integration/rbac.http.test.ts.
  If you change who can do what in FlowBoard, update it here too.
- `src/data/profile.ts`: the headline, the summary lines, and Figure 1's steps. Each step has
  an optional `source` field: paste a GitHub link to the line of FlowBoard's code where that
  step happens, and the step's name becomes a link.
- `src/data/projects.ts`: FlowBoard and WhisperBox. An empty link in `links` hides
  its button. WhisperBox's domain is expiring, so swap in its Vercel URL before it does.
- `src/data/background.ts`: open source, problem solving, experience, education and skills.
- `src/app/globals.css`: the colour and type tokens, and Figure 1's animation.

Rule for everything in `src/data`: only what is true. No invented numbers.

## Deploy

Push the folder to GitHub and import it on Vercel. No settings needed.
