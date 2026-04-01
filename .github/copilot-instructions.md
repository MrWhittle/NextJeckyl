# GitHub Copilot Customization

## Project Overview

This is a Next.js + TypeScript project with Tailwind CSS and Decap CMS for content management.

### Key Technologies
- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Decap CMS (Headless)
- **Hosting**: Ready for Vercel deployment
- **Package Manager**: npm

## Development Setup

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
npm run start
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Home page
│   ├── about/        # About page
│   ├── services/     # Services page
│   ├── portfolio/    # Portfolio page
│   └── contact/      # Contact page
├── config/
│   └── site.json     # Site configuration
content/              # CMS content folder
public/
├── admin/            # Decap CMS admin interface
│   ├── config.yml    # CMS configuration
│   └── index.html    # CMS UI
uploads/              # Media uploads
```

## CMS Setup

### Before Deploying to Vercel

1. Create a GitHub OAuth app for authentication
2. Deploy to Vercel
3. Set up Decap CMS with GitHub backend
4. Enable Git Gateway in Netlify Identity

See full instructions in [DEPLOYMENT.md](./DEPLOYMENT.md)

## Available npm Scripts

- `npm run dev` - Start development server
- `npm run build` - Create optimized production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Linting

Code linting is configured with ESLint. Run:
```bash
npm run lint
```

## TypeScript

TypeScript configuration is in `tsconfig.json`. Types are strict by default.

## Tailwind CSS

Tailwind CSS is configured with `tailwind.config.ts` and `postcss.config.mjs`.

## Next Steps

1. Update site configuration in `src/config/site.json`
2. Deploy to Vercel
3. Set up Decap CMS with GitHub OAuth
4. Start editing content through the admin interface
