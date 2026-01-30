# Multi-Language Recipe Blog

A modern, performant recipe blog built with Next.js, supporting English, Spanish, and French. Features Static Site Generation (SSG), internationalization (i18n), and integration with Sanity CMS.

## 🚀 Features

- ✅ **Multi-language support** (en, es, fr) with next-i18next
- ✅ **Static Site Generation (SSG)** for optimal performance
- ✅ **Sanity CMS integration** with localized content support
- ✅ **Server-side i18n** with automatic locale routing
- ✅ **SEO optimized** with next-seo and auto-generated sitemap
- ✅ **Responsive design** with Tailwind CSS
- ✅ **Image optimization** with Next.js Image component
- ✅ **Print-friendly recipe pages**
- ✅ **Social sharing** (Twitter integration)
- ✅ **Video embedding** with react-player
- ✅ **Newsletter form** with client-side validation
- ✅ **Search and filter** functionality
- ✅ **Fully dockerized** with health checks

## 📋 Requirements

- Node.js 20+
- npm or yarn
- Docker & Docker Compose (for containerized deployment)
- Sanity account (optional - mock data works out of the box)

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (Pages Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Sanity (with fallback to mock data)
- **i18n**: next-i18next
- **SEO**: next-seo
- **Forms**: react-hook-form
- **Media**: react-player

## 📦 Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd multi_language_recipe_blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   CMS_PROVIDER='sanity'
   SANITY_PROJECT_ID='your_project_id'
   SANITY_DATASET='production'
   SANITY_API_VERSION='2024-01-01'
   NEXT_PUBLIC_SITE_URL='http://localhost:3000'
   ```

   > **Note**: The app works with mock data by default if Sanity is not configured.

4. **Run development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000)

### Docker Deployment

1. **Build and start the container**
   ```bash
   docker-compose up --build -d
   ```

2. **Verify health**
   ```bash
   docker-compose ps
   ```
   
   The app should show as "healthy" after ~30 seconds.

3. **Access the application**
   
   Open [http://localhost:3000](http://localhost:3000)

4. **Stop the container**
   ```bash
   docker-compose down
   ```

## 🌍 Internationalization (i18n)

The app supports three locales:
- **English** (en) - default
- **Spanish** (es)
- **French** (fr)

### URL Structure

- English: `/` → `http://localhost:3000/recipes/classic-spanish-paella`
- Spanish: `/es` → `http://localhost:3000/es/recipes/classic-spanish-paella`
- French: `/fr` → `http://localhost:3000/fr/recipes/classic-spanish-paella`

### Translation Files

Located in `public/locales/[lang]/common.json`:
- `en/common.json` - English translations
- `es/common.json` - Spanish translations
- `fr/common.json` - French translations

## 📂 Project Structure

```
multi_language_recipe_blog/
├── components/          # Reusable React components
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── LanguageSwitcher.tsx
│   ├── Layout.tsx
│   ├── NewsletterForm.tsx
│   ├── RecipeCard.tsx
│   └── SocialShare.tsx
├── lib/                 # Utilities and data fetching
│   ├── mockData.ts      # Mock recipe data
│   ├── recipes.ts       # Recipe data fetching logic
│   ├── sanityClient.ts  # Sanity client configuration
│   └── sanityImage.ts   # Image URL builder
├── pages/               # Next.js pages (Pages Router)
│   ├── api/
│   │   └── health.ts    # Health check endpoint
│   ├── recipes/
│   │   ├── [slug].tsx   # Dynamic recipe detail page
│   │   └── index.tsx    # All recipes listing
│   ├── _app.tsx         # Custom App wrapper
│   ├── _document.tsx    # Custom Document
│   └── index.tsx        # Homepage (featured recipes)
├── public/
│   ├── locales/         # i18n translation files
│   └── sitemap.xml      # Auto-generated sitemap
├── sanity/
│   └── schemaTypes/     # Sanity schema definitions
├── scripts/
│   └── generate-sitemap.js  # Sitemap generation script
├── styles/
│   └── globals.css      # Global styles + print styles
├── types/
│   └── recipe.ts        # TypeScript type definitions
├── .env.example         # Environment variables template
├── docker-compose.yml   # Docker Compose configuration
├── Dockerfile           # Docker image definition
├── next-i18next.config.js  # i18n configuration
├── next.config.ts       # Next.js configuration
├── package.json         # Dependencies and scripts
├── tailwind.config.ts   # Tailwind CSS configuration
└── README.md            # This file
```

## 🔧 Configuration

### Sanity CMS Setup (Optional)

The application works with mock data out of the box. To connect to Sanity:

1. **Create a Sanity project** at [sanity.io](https://www.sanity.io/)
2. **Deploy the schema** in `sanity/schemaTypes/`
3. **Add content** in Sanity Studio with translations for en, es, fr
4. **Update `.env.local`** with your project credentials

### Environment Variables

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `CMS_PROVIDER` | No | CMS provider name | `sanity` |
| `SANITY_PROJECT_ID` | No* | Sanity project ID | - |
| `SANITY_DATASET` | No* | Sanity dataset name | `production` |
| `SANITY_API_VERSION` | No | Sanity API version | `2024-01-01` |
| `NEXT_PUBLIC_SITE_URL` | No | Full site URL | `http://localhost:3000` |

*Required only if using Sanity CMS

## 🧪 Testing Data

The app includes mock data for two recipes:
1. **Classic Spanish Paella** (`classic-spanish-paella`)
2. **Rustic Ratatouille** (`rustic-ratatouille`)

Both are available in all three languages and marked as featured.

## 📄 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with featured recipes |
| `/recipes` | All recipes with search and filter |
| `/recipes/[slug]` | Individual recipe detail page |
| `/api/health` | Health check endpoint |

All routes are available in all locales (e.g., `/es/recipes`, `/fr/recipes/[slug]`)

## 🏗️ Build & Deployment

### Production Build

```bash
npm run build
npm start
```

The build process automatically generates sitemap.xml.

### Docker Build

```bash
docker build -t recipe-blog .
docker run -p 3000:3000 recipe-blog
```

## ✅ Required data-testid Attributes

For automated testing:

- `featured-recipes` - Featured recipes container
- `recipe-card` - Individual recipe card
- `recipe-title` - Recipe title
- `recipe-ingredients` - Ingredients list
- `recipe-instructions` - Instructions list
- `ingredients-heading` - Ingredients section heading
- `language-switcher` - Language selector
- `search-input` - Recipe search input
- `category-filter` - Category filter dropdown
- `newsletter-form` - Newsletter form
- `newsletter-email` - Email input
- `newsletter-submit` - Submit button
- `newsletter-error` - Error message
- `newsletter-success` - Success message
- `social-share-twitter` - Twitter share button
- `comments-list` - Comments section

## 🖨️ Print Styles

Recipe pages include print-optimized styles that hide navigation, footer, and comments.

## 🌐 SEO Features

- Dynamic meta tags with next-seo
- Auto-generated sitemap.xml
- Localized Open Graph tags
- Proper HTML lang attribute per locale
- Optimized images with Next.js Image
- Static generation for fast loading

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production + generate sitemap |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run generate-sitemap` | Generate sitemap.xml |

## 📚 Architecture

### Rendering Strategy
- **SSG (Static Site Generation)**: Used for all pages
- **getStaticProps**: Fetches data at build time
- **getStaticPaths**: Pre-renders all recipe pages
- **Revalidation**: 60 seconds (ISR)

### Data Flow
1. Pages call functions in `lib/recipes.ts`
2. If Sanity is configured, fetch from CMS
3. Otherwise, use mock data from `lib/mockData.ts`
4. Data is normalized to common `Recipe` type
5. Components render using normalized data

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

