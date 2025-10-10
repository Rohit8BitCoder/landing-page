# Business Consulting CMS

A modern, full-stack business consulting website built with Next.js, Supabase, and Tailwind CSS. Features a dynamic blog system, contact form, admin panel, and theme customization.

## 🚀 Features

- **Landing Page**: Modern, responsive design with dynamic content
- **Blog System**: Dynamic blog posts with sections and thumbnails
- **Contact Form**: Stores submissions in Supabase with admin access
- **Admin Panel**: Secure authentication and dashboard
- **Theme Customization**: Live theme editor with color pickers
- **Protected Routes**: Middleware-based authentication
- **Row Level Security**: Secure database access with RLS policies

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Authentication**: Supabase Auth with RLS
- **State Management**: React Context API
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm
- Supabase account
- Git

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd business-consulting
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Create a `.env.local` file in the root directory:

```bash
touch .env.local
```

4. Add your Supabase credentials to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### 3. Database Setup

Run the migration to create the necessary tables:

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
4. Execute the SQL

Or use the Supabase CLI:

```bash
npx supabase init
npx supabase db push
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

## 🔐 Admin Access

### Creating an Admin Account

1. Go to `/admin/signup`
2. Create your admin account
3. The system automatically grants admin privileges
4. Sign in at `/admin/login`

### Admin Features

- **Dashboard**: View all contact form submissions
- **Theme Editor**: Customize colors with live preview
- **Protected Routes**: Secure admin-only access

## 🎨 Theme Customization

The theme system allows real-time customization:

- **Primary Color**: Main brand color
- **Secondary Color**: Supporting brand color  
- **Background Color**: Page background
- **Text Color**: Main text color
- **Accent Color**: Highlight color

Changes are applied instantly across the entire site using CSS variables.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   │   ├── dashboard/     # Admin dashboard
│   │   ├── login/         # Admin login
│   │   ├── signup/        # Admin signup
│   │   └── theme/         # Theme editor
│   ├── blog/              # Blog pages
│   └── components/        # Page components
├── components/            # Reusable UI components
├── contexts/              # React Context providers
│   ├── AuthContext.tsx    # Authentication state
│   └── ThemeContext.tsx   # Theme state
├── lib/                   # Utilities and configurations
│   └── supabase/          # Supabase client setup
└── middleware.ts          # Route protection
```

## 🗄️ Database Schema

### Tables

- **contact_info**: Contact form submissions
- **theme_settings**: Website theme configuration
- **admin_users**: Admin user management
- **blog_posts**: Blog post metadata
- **blog_sections**: Blog post content sections

### Row Level Security (RLS)

- Contact info: Public insert, admin-only read
- Theme settings: Public read, admin-only write
- Admin users: Self-managed records

## 🔧 Configuration

### Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key  # Optional
```

### Tailwind Configuration

The project uses Tailwind CSS with custom theme variables that integrate with the dynamic theme system.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app is compatible with any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the [Issues](https://github.com/your-repo/issues) page
- Review the [Supabase documentation](https://supabase.com/docs)
- Check [Next.js documentation](https://nextjs.org/docs)

## 🎯 Roadmap

- [ ] Blog post editor
- [ ] Image upload system
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] SEO optimization tools
