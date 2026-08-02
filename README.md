This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Lummy - Music Discovery Platform

Lummy is a music discovery platform that helps users find new songs they've never heard before. Unlike traditional recommendation systems, Lummy focuses on discovering truly new music based on sonic and structural qualities.

### Features

- **Responsive Design**: Fully responsive across all devices with mobile-friendly navigation
- **Demo Login Page**: Quick demo authentication at `/login` with social login options (Spotify, GitHub, Google)
- **Playlist Analysis**: Connect Spotify playlists and get recommendations based on the collective mood
- **Single Song Search**: Find similar tracks starting from a single song
- **Flexible Pricing**: Free, Basic, and Premium tiers with clear feature breakdown

### Pages

- `/` - Home page with value propositions
- `/login` - Spotify authentication (redirects to intended destination after login)
- `/connect-playlist` - Connect and analyze Spotify playlists
- `/song-search` - Search for similar songs
- `/pricing` - Pricing plans comparison
- `/our-approach` - Information about how Lummy works
- `/contact` - Contact form
- `/privacy` - Privacy Policy
- `/terms` - Terms & Conditions

### Key Features

- **Smart Redirects**: All "Get Started" and feature buttons route through `/login` with a return URL, ensuring users land on their intended page after authentication
- **Professional Footer**: Organized footer with Product, Company, and Legal sections
- **Legal Pages**: Complete Privacy Policy and Terms & Conditions pages

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
