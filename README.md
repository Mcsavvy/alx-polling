# PollApp - Next.js Polling Application

A modern polling application built with Next.js 15, TypeScript, Tailwind CSS, and Shadcn UI components.

## 🚀 Features

- **User Authentication**: Login and registration system
- **Poll Creation**: Create polls with multiple options
- **Poll Voting**: Vote on active polls
- **Real-time Results**: View poll results with visual progress bars
- **Dashboard**: Manage your polls and view statistics
- **Responsive Design**: Works on all devices

## 📁 Project Structure

```
alx-polling/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   │   ├── login/page.tsx        # Login page
│   │   └── register/page.tsx     # Registration page
│   ├── polls/                    # Poll-related pages
│   │   ├── page.tsx              # All polls listing
│   │   ├── create/page.tsx       # Create poll page
│   │   └── [id]/page.tsx         # Individual poll page
│   ├── dashboard/page.tsx        # User dashboard
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── auth/                     # Authentication components
│   │   ├── login-form.tsx        # Login form component
│   │   └── register-form.tsx     # Registration form component
│   ├── polls/                    # Poll-related components
│   │   ├── poll-list.tsx         # Poll listing component
│   │   ├── poll-details.tsx      # Poll details component
│   │   ├── create-poll-form.tsx  # Create poll form
│   │   └── user-polls.tsx        # User's polls component
│   ├── layout/                   # Layout components
│   │   ├── header.tsx            # Header component
│   │   ├── navigation.tsx         # Navigation component
│   │   ├── footer.tsx            # Footer component
│   │   └── user-stats.tsx        # User statistics component
│   └── ui/                       # Shadcn UI components
├── hooks/                        # Custom React hooks
│   ├── use-auth.ts               # Authentication hook
│   ├── use-polls.ts              # Polls data hook
│   └── use-poll.ts               # Single poll hook
├── lib/                          # Utility libraries
│   ├── auth.ts                   # Authentication utilities
│   ├── db.ts                     # Database operations
│   ├── utils.ts                  # General utilities
│   └── validations.ts            # Form validation schemas
├── types/                        # TypeScript type definitions
│   └── index.ts                  # Main type definitions
└── public/                       # Static assets
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Form Validation**: Zod
- **Icons**: Lucide React (via Shadcn)

## 🚦 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 TODO - Implementation Checklist

### Authentication
- [ ] Implement actual authentication logic
- [ ] Add JWT token management
- [ ] Create user session handling
- [ ] Add password hashing
- [ ] Implement logout functionality

### Database
- [ ] Set up database connection (PostgreSQL/MongoDB)
- [ ] Create user schema
- [ ] Create poll schema
- [ ] Create vote schema
- [ ] Implement CRUD operations

### Poll Features
- [ ] Implement poll creation API
- [ ] Add poll voting functionality
- [ ] Create real-time updates
- [ ] Add poll expiration handling
- [ ] Implement poll editing/deletion

### UI/UX Enhancements
- [ ] Add loading states
- [ ] Implement error handling
- [ ] Add success notifications
- [ ] Create responsive mobile navigation
- [ ] Add dark mode support

### Advanced Features
- [ ] Add poll categories/tags
- [ ] Implement poll sharing
- [ ] Add poll analytics
- [ ] Create poll templates
- [ ] Add comment system

## 🎨 Design System

The application uses Shadcn UI components with a consistent design system:

- **Colors**: Indigo primary, neutral grays
- **Typography**: Geist Sans and Geist Mono fonts
- **Spacing**: Consistent spacing scale
- **Components**: Reusable UI components

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Consistent component structure

## 📄 License

This project is licensed under the MIT License.