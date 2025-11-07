# AI-Powered Learning Management System

An interactive Learning Management System that transforms educational content into engaging AI-powered learning experiences.

## Features

- **AI Content Processing**: Upload PDFs and automatically convert them into structured learning modules
- **Intelligent Language Detection**: Automatically detects and configures content language
- **Interactive AI Tutors**: Dynamic character creation via Convai API for personalized learning
- **Smart Assessment**: OpenAI-powered conversation analysis and feedback
- **Progress Tracking**: Comprehensive analytics for students and teachers
- **Multi-Role Support**: Separate interfaces for students, teachers, and administrators

## Tech Stack

- **Frontend**: Next.js 14+, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase (PostgreSQL)
- **AI Integration**: OpenAI GPT-4, Convai API, Ready Player Me
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage

## Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier available)
- OpenAI API key (requires payment)
- Convai API key (free trial available)

## Quick Start

### 1. Clone and Install

```bash
cd lmsai
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase-schema.sql`
3. Get your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

OPENAI_API_KEY=your_openai_api_key

NEXT_PUBLIC_CONVAI_API_KEY=your_convai_api_key

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
lmsai/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── api/          # API routes
│   │   ├── auth/         # Authentication pages
│   │   ├── dashboard/    # Main dashboard
│   │   ├── teacher/      # Teacher interface
│   │   ├── student/      # Student interface
│   │   └── admin/        # Admin interface
│   ├── components/       # React components
│   │   ├── ui/           # UI components
│   │   ├── auth/         # Auth components
│   │   ├── teacher/      # Teacher components
│   │   ├── student/      # Student components
│   │   └── shared/       # Shared components
│   ├── lib/              # Utility libraries
│   │   ├── supabase/     # Supabase client
│   │   ├── openai/       # OpenAI integration
│   │   └── convai/       # Convai integration
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Helper functions
├── public/               # Static assets
└── supabase-schema.sql   # Database schema
```

## Key Features Implementation

### For Teachers

1. **Upload Educational Content**
   - Support for PDF documents
   - Automatic language detection
   - AI-powered content extraction

2. **Create Learning Modules**
   - Structured learning objectives
   - Key concepts and vocabulary
   - Conversation scenarios
   - Custom assessment rubrics

3. **AI Character Management**
   - Automatic character creation via Convai API
   - Custom backstories and personalities
   - Knowledge base integration

4. **Track Student Progress**
   - View completion rates
   - Analyze performance metrics
   - Export data to CSV

### For Students

1. **Browse Learning Modules**
   - Filter by topic and difficulty
   - Preview module content
   - Track personal progress

2. **Interactive Learning**
   - Text and voice conversations with AI tutors
   - 3D avatar visualization
   - Real-time feedback

3. **Performance Analytics**
   - View scores and achievements
   - Identify strengths and weaknesses
   - Get personalized recommendations

### For Administrators

1. **User Management**
   - Manage teachers and students
   - Assign roles and permissions
   - Monitor platform usage

2. **System Analytics**
   - Platform-wide statistics
   - Engagement metrics
   - Data export capabilities

## Database Schema

The application uses PostgreSQL via Supabase with the following main tables:

- `users`: User profiles with role-based access
- `modules`: Learning modules created by teachers
- `conversations`: Student-AI interaction transcripts
- `feedback`: AI-generated assessments and scores
- `progress`: Student progress tracking

See `supabase-schema.sql` for complete schema and RLS policies.

## API Integrations

### OpenAI

Used for:
- Content extraction from PDFs
- Language detection
- Conversation analysis
- Feedback generation

### Convai

Used for:
- Creating AI character tutors
- Real-time voice and text conversations
- Emotion-driven avatar animations

### Ready Player Me

Used for:
- 3D avatar generation
- Avatar customization

## Development Workflow

### Phase 1: Foundation (Completed)
- ✅ Project setup and configuration
- ✅ Database schema design
- ✅ Authentication implementation
- ✅ Basic UI layouts

### Phase 2: Teacher Tools (Next)
- [ ] PDF upload and processing
- [ ] Content extraction with OpenAI
- [ ] Module creation interface
- [ ] Convai character creation

### Phase 3: Student Experience
- [ ] Module browser
- [ ] Convai chat integration
- [ ] Voice conversation support
- [ ] 3D avatar display

### Phase 4: Analytics & Polish
- [ ] Feedback system
- [ ] Analytics dashboards
- [ ] Admin panel
- [ ] CSV export
- [ ] Testing and optimization

## Security

- Row Level Security (RLS) enabled on all tables
- Role-based access control (RBAC)
- API key protection via environment variables
- Secure file uploads with Supabase Storage

## Performance Optimization

- Server-side rendering with Next.js
- Image optimization with next/image
- Lazy loading for modules
- Caching for OpenAI responses

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- AWS Amplify
- Google Cloud Run

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `NEXT_PUBLIC_CONVAI_API_KEY` | Convai API key | Yes |
| `NEXT_PUBLIC_RPM_SUBDOMAIN` | Ready Player Me subdomain | No |
| `NEXT_PUBLIC_APP_URL` | Application URL | Yes |

## Troubleshooting

### Database Connection Issues
- Verify Supabase URL and keys in `.env.local`
- Check if database schema is properly created
- Ensure RLS policies are enabled

### OpenAI API Errors
- Verify API key is valid and has credits
- Check rate limits
- Ensure proper error handling in API routes

### Convai Integration Issues
- Verify Convai API key
- Check character ID is valid
- Ensure proper CORS configuration

## Contributing

This is a private project. For issues or feature requests, please contact the development team.

## License

Proprietary - All rights reserved

## Support

For technical support or questions:
- Check the documentation in `/docs`
- Review the troubleshooting section above
- Contact the development team

---

Built with ❤️ using Next.js, Supabase, OpenAI, and Convai
