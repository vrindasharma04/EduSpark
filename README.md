# EduSpark - Interactive Learning Platform for Children

EduSpark is a modern, full-stack web application designed to promote education, engagement, and awareness about child rights through interactive learning modules, educational games, and an AI chatbot assistant.

## Features

### Landing Page
- Beautiful, modern UI with gradient colors and smooth animations
- Responsive design for mobile and desktop
- Sections explaining child rights awareness
- Hero section with compelling tagline "Learn Smart, Play Smart"

### Authentication System
- Secure email/password authentication using Supabase Auth
- Sign up with name, email, and password
- Login page with form validation
- Protected routes for authenticated users only
- Automatic session management

### Dashboard
- Personalized welcome message with user's name
- Feature cards for quick navigation to:
  - Learning Modules
  - Educational Games
  - Chatbot Assistant
- Progress tracking display
- Quick tips for learners

### Learning Modules
- Three categories: Math, Science, and General Knowledge
- Interactive quizzes with multiple-choice questions
- Real-time feedback on answers
- Progress tracking and score calculation
- Six pre-loaded modules including:
  - Basic Addition
  - Multiplication Basics
  - Water Cycle
  - Solar System
  - Child Rights
  - Healthy Habits

### Educational Games
- **Quick Quiz**: Test knowledge with trivia questions
- **Memory Match**: Train memory by finding matching pairs
- Score tracking and performance statistics
- Colorful, engaging UI designed for children

### Chatbot Assistant
- Interactive chat interface
- Predefined responses for common questions
- Topics covered:
  - Child rights
  - Learning tips
  - Math and Science
  - Safety awareness
  - Platform navigation
- Quick question shortcuts

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons

### Backend & Database
- **Supabase** for:
  - PostgreSQL database
  - Authentication
  - Real-time subscriptions
  - Row Level Security (RLS)

### Database Schema
- `learning_modules`: Store learning content and quizzes
- `user_progress`: Track user completion and scores
- `game_scores`: Record game performance

## Project Structure

```
eduspark/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/          # React contexts
│   │   └── AuthContext.tsx
│   ├── lib/               # Utilities and configurations
│   │   ├── supabase.ts
│   │   └── database.types.ts
│   ├── pages/             # Page components
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── Dashboard.tsx
│   │   ├── LearnPage.tsx
│   │   ├── GamesPage.tsx
│   │   └── ChatbotPage.tsx
│   ├── App.tsx            # Main app component with routing
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── .env                   # Environment variables
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd eduspark
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API
3. Copy your project URL and anon/public key

### Step 4: Configure Environment Variables

Update the `.env` file with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 5: Database Setup

The database schema has already been created with migrations. The following tables are included:
- `learning_modules` with sample content
- `user_progress` for tracking
- `game_scores` for game statistics

All tables have Row Level Security (RLS) enabled for data protection.

### Step 6: Run the Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Step 7: Build for Production
```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Features Breakdown

### Authentication Flow
1. User signs up with name, email, and password
2. Supabase creates user account and sends confirmation (if enabled)
3. User logs in with credentials
4. Session is managed automatically
5. Protected routes redirect unauthenticated users to login

### Learning System
1. User selects a learning module
2. Interactive quiz begins with multiple-choice questions
3. Instant feedback on each answer
4. Progress bar shows completion status
5. Final score and lesson summary displayed
6. Progress saved to database

### Game System
1. User chooses a game (Quiz or Memory Match)
2. Game tracks moves/score in real-time
3. Completion screen shows final statistics
4. Score saved to database for tracking
5. Option to replay or choose another game

### Chatbot System
1. Predefined responses for common topics
2. Keyword matching for relevant answers
3. Quick question buttons for easy access
4. Conversation history maintained during session
5. Educational and child-friendly responses

## Security Features

- Row Level Security (RLS) on all database tables
- Users can only access their own data
- Authentication required for all protected routes
- Secure password handling via Supabase Auth
- Environment variables for sensitive configuration

## Design Principles

- Child-friendly color scheme (blue, purple, green, yellow)
- Smooth animations and transitions
- Responsive design for all screen sizes
- Clear visual hierarchy
- Accessible and intuitive interface
- Consistent spacing and layout

## Child Rights Education

EduSpark promotes awareness of fundamental child rights:
- Right to Education
- Right to Protection
- Right to Health Care
- Right to Play and Rest
- Right to Express Opinions

## Future Enhancements

- More learning modules and categories
- Additional educational games
- Leaderboards and achievements
- Parent/teacher dashboard
- Advanced chatbot with AI integration
- Peer collaboration features
- Offline mode support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This is an educational project. Contributions are welcome for bug fixes, new features, and improved content.

## License

MIT License - Feel free to use this project for educational purposes.

## Support

For issues or questions, please create an issue in the repository.

---

Built with love for children's education and empowerment.
