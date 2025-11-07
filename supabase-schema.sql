-- AI-Powered LMS Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE user_role AS ENUM ('student', 'teacher', 'admin');
CREATE TYPE module_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE conversation_status AS ENUM ('in_progress', 'completed', 'abandoned');
CREATE TYPE progress_status AS ENUM ('not_started', 'in_progress', 'completed');

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Modules table
CREATE TABLE public.modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  teacher_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  language TEXT NOT NULL DEFAULT 'en',
  content JSONB NOT NULL DEFAULT '{}',
  convai_character_id TEXT,
  avatar_url TEXT,
  status module_status NOT NULL DEFAULT 'draft',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Conversations table
CREATE TABLE public.conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  session_id TEXT NOT NULL,
  transcript JSONB NOT NULL DEFAULT '[]',
  duration_seconds INTEGER DEFAULT 0,
  status conversation_status NOT NULL DEFAULT 'in_progress',
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Feedback table
CREATE TABLE public.feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  overall_score NUMERIC(5,2) NOT NULL,
  category_scores JSONB NOT NULL DEFAULT '[]',
  strengths TEXT[] DEFAULT '{}',
  areas_for_improvement TEXT[] DEFAULT '{}',
  recommendations TEXT[] DEFAULT '{}',
  ai_analysis TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Progress table
CREATE TABLE public.progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  status progress_status NOT NULL DEFAULT 'not_started',
  attempts INTEGER DEFAULT 0,
  best_score NUMERIC(5,2),
  last_accessed TIMESTAMP WITH TIME ZONE,
  completion_date TIMESTAMP WITH TIME ZONE,
  UNIQUE(student_id, module_id)
);

-- Create indexes for better performance
CREATE INDEX idx_modules_teacher ON public.modules(teacher_id);
CREATE INDEX idx_modules_status ON public.modules(status);
CREATE INDEX idx_conversations_student ON public.conversations(student_id);
CREATE INDEX idx_conversations_module ON public.conversations(module_id);
CREATE INDEX idx_conversations_status ON public.conversations(status);
CREATE INDEX idx_feedback_student ON public.feedback(student_id);
CREATE INDEX idx_feedback_module ON public.feedback(module_id);
CREATE INDEX idx_progress_student ON public.progress(student_id);
CREATE INDEX idx_progress_module ON public.progress(module_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to tables
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_modules_updated_at
  BEFORE UPDATE ON public.modules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all users"
  ON public.users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Modules table policies
CREATE POLICY "Anyone can view published modules"
  ON public.modules FOR SELECT
  USING (status = 'published');

CREATE POLICY "Teachers can view their own modules"
  ON public.modules FOR SELECT
  USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can create modules"
  ON public.modules FOR INSERT
  WITH CHECK (
    teacher_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

CREATE POLICY "Teachers can update their own modules"
  ON public.modules FOR UPDATE
  USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can delete their own modules"
  ON public.modules FOR DELETE
  USING (teacher_id = auth.uid());

-- Conversations table policies
CREATE POLICY "Students can view their own conversations"
  ON public.conversations FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Students can create conversations"
  ON public.conversations FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update their own conversations"
  ON public.conversations FOR UPDATE
  USING (student_id = auth.uid());

CREATE POLICY "Teachers can view conversations for their modules"
  ON public.conversations FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.modules
      WHERE id = module_id AND teacher_id = auth.uid()
    )
  );

-- Feedback table policies
CREATE POLICY "Students can view their own feedback"
  ON public.feedback FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Teachers can view feedback for their modules"
  ON public.feedback FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.modules
      WHERE id = module_id AND teacher_id = auth.uid()
    )
  );

CREATE POLICY "System can create feedback"
  ON public.feedback FOR INSERT
  WITH CHECK (true);

-- Progress table policies
CREATE POLICY "Students can view their own progress"
  ON public.progress FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Students can update their own progress"
  ON public.progress FOR UPDATE
  USING (student_id = auth.uid());

CREATE POLICY "System can insert progress"
  ON public.progress FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Teachers can view progress for their modules"
  ON public.progress FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.modules
      WHERE id = module_id AND teacher_id = auth.uid()
    )
  );

-- Storage bucket for PDF uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('module-files', 'module-files', false);

-- Storage policies
CREATE POLICY "Teachers can upload files"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'module-files' AND
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role IN ('teacher', 'admin')
    )
  );

CREATE POLICY "Teachers can view their own files"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'module-files' AND
    owner = auth.uid()
  );

CREATE POLICY "Teachers can delete their own files"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'module-files' AND
    owner = auth.uid()
  );

-- Function to create user profile after signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'student')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Analytics views for dashboards
CREATE OR REPLACE VIEW public.module_analytics AS
SELECT
  m.id,
  m.title,
  m.teacher_id,
  COUNT(DISTINCT p.student_id) as total_students,
  COUNT(DISTINCT c.id) as total_conversations,
  AVG(f.overall_score) as average_score,
  COUNT(DISTINCT CASE WHEN p.status = 'completed' THEN p.student_id END) as completed_count
FROM public.modules m
LEFT JOIN public.progress p ON m.id = p.module_id
LEFT JOIN public.conversations c ON m.id = c.module_id
LEFT JOIN public.feedback f ON m.id = f.module_id
GROUP BY m.id, m.title, m.teacher_id;

CREATE OR REPLACE VIEW public.student_analytics AS
SELECT
  u.id,
  u.full_name,
  COUNT(DISTINCT p.module_id) as enrolled_modules,
  COUNT(DISTINCT CASE WHEN p.status = 'completed' THEN p.module_id END) as completed_modules,
  AVG(f.overall_score) as average_score,
  COUNT(DISTINCT c.id) as total_conversations
FROM public.users u
LEFT JOIN public.progress p ON u.id = p.student_id
LEFT JOIN public.conversations c ON u.id = c.student_id
LEFT JOIN public.feedback f ON u.id = f.student_id
WHERE u.role = 'student'
GROUP BY u.id, u.full_name;

-- Grant access to views
GRANT SELECT ON public.module_analytics TO authenticated;
GRANT SELECT ON public.student_analytics TO authenticated;
