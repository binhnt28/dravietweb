# Overview

This is an e-commerce website for selling Vietnamese bird's nest products (Yến sào) by **CÔNG TY TNHH KHANG LONG VIỆT** (Dra Viet Co.,Ltd). The platform provides a full-featured online shopping experience with product browsing, cart management, checkout, order tracking, blog content, and admin functionality. The application is built as a modern full-stack web application with a React frontend and Express backend, using PostgreSQL for data persistence.

**Company Information:**
- **Name**: Công ty TNHH Khang Long Việt (Dragon Viet Company Limited - Dra Viet Co.,Ltd)
- **Tagline**: "Món Quà Dành Cho Nhà Quý Tộc" / "The Premium For The Noble"
- **Address**: 192 Dương Quang Đông, phường Hòa Thuận, tỉnh Vĩnh Long
- **Phone**: +84 0975110919
- **Email**: info@draviet.vn
- **Website**: www.draviet.vn

# Recent Updates (September 30, 2025)

**Complete Rebranding with Real Assets:**
- ✅ Integrated actual company logo (Logo_1759215530306.jpg) across all pages (header, footer, landing)
- ✅ Added company banner (Baner_1759215530298.jpg) to homepage hero section
- ✅ Incorporated product certification document (cong-bo-san-pham.jpg) in About page
- ✅ Added real product photography gallery in About page:
  - hop-yen.jpg (gift box packaging)
  - hu-yen.jpg (jar packaging)
  - san-pham-1.jpg, san-pham-2.jpg, san-pham-3.jpg (product images)
- ✅ All assets moved to client/public/ directory for proper Vite serving
- ✅ Updated all company contact information across pages (address, phone, email)
- ✅ Enhanced About page with product certification and real product gallery
- ✅ SEO optimization with proper meta tags and Open Graph implementation

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Build Tool**
- React with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching

**UI Components & Styling**
- Shadcn UI component library (Radix UI primitives) for accessible, customizable components
- Tailwind CSS for utility-first styling with custom theming
- CSS variables for theme customization (maroon red primary hsl(0, 55%, 40%) and gold secondary hsl(42, 85%, 55%) matching Khang Long Việt branding)
- Custom fonts: Inter (sans-serif), Playfair Display (serif) for elegant product presentation
- Brand assets: Logo (Logo_1759215530306.jpg), Banner (Baner_1759215530298.jpg)

**State Management**
- React Context API for cart state (CartProvider)
- TanStack Query for caching and synchronizing server data
- React Hook Form with Zod validation for form handling

**File Upload**
- Uppy integration for image uploads with AWS S3-compatible storage
- Dashboard UI for upload management

## Backend Architecture

**Server Framework**
- Express.js with TypeScript
- ESM modules for modern JavaScript features
- Custom middleware for request logging and JSON parsing with raw body preservation

**Database Layer**
- PostgreSQL via Neon serverless driver
- Drizzle ORM for type-safe database queries
- Schema-first design with migrations stored in `/migrations`
- Database connection pooling for performance

**Authentication**
- Replit Auth (OpenID Connect) integration
- Passport.js strategy for OAuth flow
- Session-based authentication using express-session
- PostgreSQL-backed session storage (connect-pg-simple)
- User roles: regular users and admin users (isAdmin flag)

**Storage Architecture**
- Database storage layer abstraction (`IStorage` interface) in `server/storage.ts`
- Object storage integration via Google Cloud Storage SDK
- Replit sidecar for credential management
- Support for public object search paths

**API Design**
- RESTful endpoints organized by resource (categories, products, cart, orders, blog, etc.)
- Authentication middleware (`isAuthenticated`) protecting user-specific routes
- Input validation using Zod schemas from shared types
- Consistent error handling with HTTP status codes

## Database Schema

**Core Tables**
- `users`: User authentication and profile data (id, email, name, admin flag)
- `sessions`: Session storage for authentication
- `categories`: Product categories with slugs for URL-friendly navigation
- `products`: Product catalog with images array, pricing, inventory, featured flag
- `cart_items`: Shopping cart persistence per user
- `orders`: Order records with status tracking
- `order_items`: Line items for each order
- `discount_codes`: Promotional codes with validation rules
- `blog_posts`: Content management for blog articles
- `testimonials`: Customer reviews and ratings
- `contact_inquiries`: Contact form submissions

**Enums**
- `category`: raw_nest, refined_nest, pre_cooked, gift_combo
- `order_status`: pending, processing, shipped, completed, cancelled
- `payment_method`: cod, bank_transfer, momo, zalopay, vnpay
- `contact_status`: new, in_progress, resolved

**Relationships**
- Users have many cart items, orders, and contact inquiries
- Products belong to categories
- Orders contain order items which reference products
- Foreign key constraints ensure referential integrity

## Key Features

**Customer-Facing**
- Product catalog with filtering, search, and pagination
- Category-based navigation
- Shopping cart with real-time updates
- Multi-step checkout with discount code support
- Multiple payment methods (COD, bank transfer, e-wallets)
- Order history and tracking
- Blog with article browsing and detail views
- Customer testimonials display
- Contact form for inquiries
- Responsive design for mobile and desktop

**Admin Features**
- Admin dashboard (route-protected based on user.isAdmin)
- Product management (CRUD operations)
- Order management and status updates
- Customer management
- Blog post management
- Image upload capabilities

**Business Logic**
- Automatic shipping fee calculation (free over 1M VND, otherwise 50K VND)
- Discount code validation and application
- Stock management and availability checks
- Featured products and testimonials

# External Dependencies

**Third-Party Services**
- **Replit Auth**: OpenID Connect authentication provider
- **Neon Database**: Serverless PostgreSQL hosting
- **Google Cloud Storage**: Object/image storage via Replit sidecar
- **Payment Gateways**: Integration points for Momo, ZaloPay, VNPay (Vietnamese e-wallets)

**Key NPM Packages**
- `@neondatabase/serverless`: PostgreSQL driver
- `drizzle-orm`: TypeScript ORM
- `@tanstack/react-query`: Data fetching and caching
- `@radix-ui/*`: Headless UI components
- `@uppy/*`: File upload library
- `openid-client`: OAuth/OIDC client
- `passport`: Authentication middleware
- `react-hook-form`: Form management
- `zod`: Schema validation
- `express-session`: Session management

**Development Tools**
- TypeScript for type safety across frontend and backend
- Vite plugins for Replit integration (error overlay, dev banner, cartographer)
- ESBuild for backend bundling
- PostCSS with Tailwind CSS