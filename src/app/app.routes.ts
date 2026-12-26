import { Routes } from '@angular/router';
import { requireAuth } from './core/guards/require-auth';

export const routes: Routes = [
  {
    path: '',
    title: 'Color Palettes & Color Combinations | COLORceil',
    data: {
      description:
        'Discover inspiring color palettes for branding, websites, and creative projects. Explore color combinations by mood and create your own palette with COLORceil.',
    },
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'palettes',
    title: 'Explore Color Palettes for Design Inspiration | COLORceil',
    data: {
      description:
        'Find color palettes for your next design. Browse pastel, warm, bright, minimal, retro, and nature-inspired color combinations, then customize your favorite shades.',
    },
    loadComponent: () =>
      import('./features/palettes/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'search-palettes',
    title: 'Find Color Palettes by Mood or Color | COLORceil',
    data: {
      description:
        'Search color palettes by name, mood, or color code. Find matching shades and fresh color combinations for your next creative project.',
      robots: 'noindex,follow',
    },
    loadComponent: () =>
      import('./features/palettes/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'my-palettes',
    title: 'Your Saved Color Palettes | COLORceil',
    data: {
      description:
        'Keep your favorite color palettes in one place and return to the color combinations that inspire your next design.',
      robots: 'noindex,follow',
    },
    canActivate: [requireAuth],
    loadComponent: () =>
      import('./features/palettes/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'generate-palettes',
    title: 'Free Color Palette Creator for Your Designs | COLORceil',
    data: {
      description:
        'Create a custom five-color palette for your brand, website, or creative project. Adjust each shade, explore new combinations, and copy your color codes.',
    },
    loadComponent: () =>
      import('./features/palettes/generator/generator').then((m) => m.Generator),
  },
  {
    path: 'guide',
    title: 'Color Guide & FAQ | COLORceil',
    data: {
      description:
        'Learn how to build balanced five-color palettes with the 60-30-10 rule, check text contrast, map HEX codes to CSS variables, and read answers to common COLORceil questions.',
    },
    loadComponent: () =>
      import('./features/info/guide/guide').then((m) => m.Guide),
  },
  {
    path: 'about',
    title: 'About COLORceil — Color Palette Studio',
    data: {
      description:
        'Learn about COLORceil, a distraction-free color palette studio for discovering, customizing, and saving five-color combinations for web and brand design.',
    },
    loadComponent: () =>
      import('./features/info/about/about').then((m) => m.About),
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | COLORceil',
    data: {
      description:
        'Read how COLORceil handles account emails, HttpOnly session cookies, local draft storage, and public saved palettes.',
    },
    loadComponent: () =>
      import('./features/info/privacy/privacy').then((m) => m.Privacy),
  },
  {
    path: 'terms',
    title: 'Terms of Use | COLORceil',
    data: {
      description:
        'Review the terms for using COLORceil color palettes in personal and commercial projects and sharing saved palettes in the public library.',
    },
    loadComponent: () =>
      import('./features/info/terms/terms').then((m) => m.Terms),
  },
  ...['signin', 'signup', 'forgotpassword', 'reset-password'].map((path) => ({
    path,
    title: `${path === 'signup' ? 'Sign up' : path === 'signin' ? 'Sign in' : 'Reset password'} — COLORceil`,
    data: {
      description:
        'Your next great color combination starts here. Join COLORceil to keep your favorite palettes together.',
      robots: 'noindex,follow',
    },
    loadComponent: () => import('./features/auth/auth').then((m) => m.Auth),
  })),
  {
    path: '**',
    title: 'Page Not Found | COLORceil',
    data: {
      description:
        'Explore inspiring color palettes and create a color combination for your next design with COLORceil.',
      robots: 'noindex,follow',
    },
    loadComponent: () =>
      import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
