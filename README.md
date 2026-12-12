# Nicanor Nicolas · Portfolio

Personal portfolio built with Next.js 13 (App Router), TypeScript and Tailwind CSS, deployed on Vercel.

## Editing content

All portfolio content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).
Projects, open-source PRs, experience, certifications, skills, the journey timeline and the CV
download list are plain data, and the components only render it.

Rule for links: only link to public, working destinations. Private codebases use
`privateRepo: true` and show a "Private codebase" badge instead of a repository link.

## CVs

The downloadable CVs are generated from HTML sources in [`cv/`](cv/):

| Source | Output |
|---|---|
| `cv/backend-network-systems.html` | `public/cv/Nicanor_Nicolas_CV_Backend_Network_Systems.pdf` |
| `cv/ml-ai-evaluation.html` | `public/cv/Nicanor_Nicolas_CV_ML_AI_Evaluation.pdf` |
| `cv/it-change-release.html` | `public/cv/Nicanor_Nicolas_CV_IT_Change_Release.pdf` |

Edit the HTML, then rebuild the PDFs with headless Chrome:

```bash
npm run cv
```

Keep references out of public CVs ("Available on request"); they contain other people's contact details.

## Structure

```
cv/                         CV HTML sources, shared stylesheet, build script
public/
  certificates/             Certificate PDFs linked from the Certifications section
  cv/                       Generated CV PDFs
  images/                   Profile, portrait and social images
src/
  data/portfolio.ts         All site content
  app/
    page.tsx                Section order
    layout.tsx              Metadata, fonts, theme provider
    components/
      layout/               Navbar, Footer, ThemeToggle, nav links
      sections/             Hero, About, FeaturedProjects (Production Work), Experience,
                            OpenSource, InfraAndAI, Skills, Contact
      ui/                   ProjectCard, SectionHeading, CvMenu
```

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also type-checks and lints)
```
