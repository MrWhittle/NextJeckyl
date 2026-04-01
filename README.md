# Multi-Page Next.js Site with Decap CMS

A modern, responsive multi-page website built with Next.js, TypeScript, Tailwind CSS, and Decap CMS for content management.

## Features

- ✨ **Modern Tech Stack**: Next.js 16, TypeScript, Tailwind CSS
- 📝 **Headless CMS**: Decap CMS with GitHub backend
- 🎨 **Responsive Design**: Beautiful, mobile-first design
- ⚡ **High Performance**: Optimized for speed and SEO
- 🔐 **Type Safe**: Full TypeScript support
- 📱 **Mobile Ready**: Works great on all devices

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/              # Pages (Home, About, Services, Portfolio, Contact)
├── config/           # Site configuration
├── components/       # Reusable React components
└── styles/           # Global styles
public/
├── admin/            # Decap CMS admin interface
└── uploads/          # Uploaded media files
content/              # CMS-managed content
```

## Pages

- **Home** (`/`) - Welcome page with navigation
- **About** (`/about`) - About your organization
- **Services** (`/services`) - Your service offerings
- **Portfolio** (`/portfolio`) - Recent projects showcase
- **Contact** (`/contact`) - Contact form and information

## Content Management

The site includes Decap CMS for easy content editing:

1. Go to `/admin` on your deployed site
2. Log in with GitHub
3. Edit pages, create new ones, and manage content
4. Changes are automatically committed to your repository

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [vercel.com](https://vercel.com)
3. Vercel will automatically deploy every push

For detailed setup instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## Environment Variables

No environment variables are required for basic functionality. For CMS OAuth, see the deployment guide.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Decap CMS](https://decapcms.org/) - Headless CMS
- [GitHub](https://github.com/) - Content backend

## Customization

### Site Configuration

Edit `src/config/site.json` to update site-wide settings like title, description, author, and social links.

### Styling

Tailwind CSS configuration is in `tailwind.config.ts`. Customize colors, fonts, and other design tokens there.

### CMS Configuration

Update `public/admin/config.yml` to modify the CMS interface and content structure.

## Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Build errors
```bash
rm -rf .next
npm run build
```

### TypeScript errors
```bash
npm run lint
```

## License

MIT

## Support

For help with:
- Next.js: [Next.js Documentation](https://nextjs.org/docs)
- Tailwind: [Tailwind CSS Docs](https://tailwindcss.com/docs)
- Decap CMS: [Decap CMS Docs](https://decapcms.org/docs)

## Links

- [Deployment Guide](./DEPLOYMENT.md)
- [Development Guide](./.github/copilot-instructions.md)

