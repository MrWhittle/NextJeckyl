# Deployment Guide

## Deploy to Vercel

### Step 1: Push to GitHub

1. Create a GitHub repository for this project
2. Add the remote:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"

Vercel will automatically detect it's a Next.js project and configure it correctly.

## Set Up Decap CMS

### Step 1: Create GitHub OAuth App

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: Your Site Name CMS
   - **Homepage URL**: `https://your-vercel-site.vercel.app`
   - **Authorization callback URL**: `https://your-vercel-site.vercel.app/api/auth/callback`
4. Copy the Client ID and generate a Client Secret
5. Save these for later

### Step 2: Deploy with Environment Variables (Optional)

For automated CMS setup, you can add environment variables in Vercel:

1. Go to Project Settings → Environment Variables
2. Add:
   - `GITHUB_ID`: Your OAuth App Client ID
   - `GITHUB_SECRET`: Your OAuth App Client Secret

### Step 3: Configure Decap CMS

The CMS is available at: `https://your-vercel-site.vercel.app/admin`

For the first time:
1. Update `public/admin/config.yml` with your repository name:
   ```yaml
   backend:
     name: github
     repo: yourusername/your-repo  # Change this
   ```

### Step 4: Enable GitHub Authentication

Your site already has the Netlify Identity script embedded. To enable CMS editing:

1. Users can log in to `/admin`
2. Authenticate with GitHub
3. Edit and publish content
4. Changes are committed directly to your repository

## Custom Domain

### With Vercel

1. Go to Vercel Project Settings → Domains
2. Add your custom domain
3. Follow the DNS setup instructions

## Environment Setup

No environment variables are required for the basic setup. The CMS will work with GitHub OAuth directly.

## Troubleshooting

### CMS not loading
- Check that the GitHub OAuth app is configured correctly
- Verify the repository name matches in `public/admin/config.yml`
- Ensure the URL in the OAuth app settings matches your Vercel domain

### Changes not saving
- Check that you've enabled Git Gateway in Decap CMS settings
- Verify GitHub OAuth credentials are correct
- Check repository permissions

### Build failures
- Run `npm run build` locally to see the error
- Check Node.js and npm versions match Vercel's requirements
- Verify all dependencies are in package.json

## Rolling Back

To revert to a previous version:
```bash
git revert HEAD
git push
# Vercel will automatically rebuild and deploy
```

## Performance Optimization

The site is pre-configured with:
- Image optimization
- Static page prerendering
- TypeScript for type safety
- Tailwind CSS for optimized styles

All pages are prerendered as static content for maximum performance.
