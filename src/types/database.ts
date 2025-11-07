// User roles
export type UserRole = 'student' | 'teacher' | 'admin';

// Database types
export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  teacher_id: string;
  language: string;
  content: ModuleContent;
  convai_character_id?: string;
  avatar_url?: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface ModuleContent {
  learning_objectives: string[];
  key_concepts: KeyConcept[];
  vocabulary: VocabularyItem[];
  conversation_scenarios: ConversationScenario[];
  assessment_rubric: AssessmentRubric;
  ai_prompts: AIPrompts;
}

export interface KeyConcept {
  title: string;
  description: string;
  examples?: string[];
}

export interface VocabularyItem {
  term: string;
  definition: string;
  context?: string;
}

export interface ConversationScenario {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  sample_questions: string[];
  expected_topics: string[];
}

export interface AssessmentRubric {
  categories: RubricCategory[];
  scoring: {
    excellent: { min: number; max: number; description: string };
    good: { min: number; max: number; description: string };
    fair: { min: number; max: number; description: string };
    needs_improvement: { min: number; max: number; description: string };
  };
}

export interface RubricCategory {
  name: string;
  weight: number;
  criteria: string[];
}

export interface AIPrompts {
  character_backstory: string;
  system_prompt: string;
  evaluation_prompt: string;
}

export interface Conversation {
  id: string;
  student_id: string;
  module_id: string;
  session_id: string;
  transcript: ConversationMessage[];
  duration_seconds: number;
  status: 'in_progress' | 'completed' | 'abandoned';
  started_at: string;
  completed_at?: string;
}

export interface ConversationMessage {
  id: string;
  role: 'student' | 'ai';
  content: string;
  timestamp: string;
  emotion?: string;
}

export interface Feedback {
  id: string;
  conversation_id: string;
  student_id: string;
  module_id: string;
  overall_score: number;
  category_scores: CategoryScore[];
  strengths: string[];
  areas_for_improvement: string[];
  recommendations: string[];
  ai_analysis: string;
  created_at: string;
}

export interface CategoryScore {
  category: string;
  score: number;
  max_score: number;
  feedback: string;
}

export interface Progress {
  id: string;
  student_id: string;
  module_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  attempts: number;
  best_score?: number;
  last_accessed?: string;
  completion_date?: string;
}

export interface Analytics {
  total_students: number;
  total_modules: number;
  total_conversations: number;
  average_score: number;
  completion_rate: number;
  engagement_metrics: EngagementMetrics;
}

export interface EngagementMetrics {
  daily_active_users: number;
  average_session_duration: number;
  popular_modules: { module_id: string; title: string; enrollments: number }[];
}

// Convai types
export interface ConvaiCharacter {
  character_id: string;
  character_name: string;
  backstory: string;
  voice_type: string;
  language_code: string;
}

export interface ConvaiSession {
  session_id: string;
  character_id: string;
  actions: string[];
}

// Ready Player Me types
export interface RPMAvatar {
  avatar_url: string;
  model_url: string;
  gender: 'male' | 'female' | 'neutral';
}
