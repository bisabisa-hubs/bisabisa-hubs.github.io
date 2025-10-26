# Panto - Premium Furniture E-Commerce Website

## Project Overview
Panto is a modern furniture e-commerce website built with React, TypeScript, and Express. The project features an elegant design for browsing and purchasing premium furniture pieces.

## Recent Changes
- **October 26, 2025**: Successfully migrated from Lovable to Replit fullstack environment
  - Restructured project from frontend-only to fullstack architecture
  - Moved all frontend code from `src/` to `client/src/`
  - Created Express backend server in `server/` directory
  - Updated routing from react-router-dom to wouter
  - Configured Vite for fullstack development
  - Fixed Express 5 compatibility issues with wildcard routes
  - Resolved tsx watch hanging issues by using standard tsx execution

## Project Architecture

### Frontend (`client/`)
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom theme
- **State Management**: TanStack Query (React Query v5)
- **Form Handling**: React Hook Form with Zod validation

### Backend (`server/`)
- **Framework**: Express 5
- **Runtime**: Node.js with tsx for TypeScript execution
- **Storage**: In-memory storage (MemStorage) - can be extended to database
- **Development**: Vite middleware for HMR in development mode

### Shared (`shared/`)
- **Schema**: Drizzle ORM schema definitions
- **Types**: Shared TypeScript types between frontend and backend

## Key Features
- Responsive navigation with mobile menu
- Product browsing and detail pages
- Shopping cart functionality (UI ready)
- Multiple pages: Home, Shop, About, Services, Contact
- Modern, accessible UI components
- SEO-optimized with meta tags and Open Graph

## Development Workflow

### Running the Project
```bash
npm run dev  # Starts Express server with Vite middleware on port 5000
```

### Building for Production
```bash
npm run build  # Builds frontend assets
npm run start  # Runs production server
```

### Project Structure
```
/
├── client/          # Frontend React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── lib/          # Utilities and query client
│   │   └── assets/       # Images and static assets
│   ├── index.html
│   └── public/
├── server/          # Backend Express server
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API routes
│   ├── vite.ts      # Vite integration
│   └── storage.ts   # Storage interface
├── shared/          # Shared types and schemas
│   └── schema.ts
└── package.json
```

## User Preferences
- None specified yet

## Technical Notes
- Using Express 5 which has different route handling than Express 4
- Removed wildcard `"*"` routes in favor of standard middleware
- Using `tsx` instead of `tsx watch` to avoid esbuild hanging issues
- Vite configured with `appType: "spa"` for single-page application mode
- All paths aliased: `@/` for client/src, `@shared/` for shared, `@assets/` for assets

## Known Issues
- None at this time

## Next Steps
- Add backend API endpoints as needed
- Implement shopping cart persistence
- Add product data management
- Set up database if persistent storage is needed
