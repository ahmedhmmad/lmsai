import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Helper function for content extraction from PDFs
export async function extractContentFromText(text: string, language?: string) {
  const prompt = `
You are an educational content analyzer. Extract structured learning content from the following text.

${language ? `The content is in ${language}. Please maintain the original language for all extracted content.` : ''}

Extract the following:
1. Module title
2. Learning objectives (3-5 clear, measurable objectives)
3. Key concepts (main topics with descriptions)
4. Important vocabulary terms with definitions
5. Potential conversation scenarios for AI tutoring
6. Assessment criteria

Format the response as a JSON object with the following structure:
{
  "title": "Module Title",
  "description": "Brief description",
  "language": "detected language code (e.g., 'ar', 'en')",
  "learning_objectives": ["objective 1", "objective 2", ...],
  "key_concepts": [
    {"title": "concept name", "description": "explanation", "examples": ["example1", ...]}
  ],
  "vocabulary": [
    {"term": "term", "definition": "definition", "context": "usage context"}
  ],
  "conversation_scenarios": [
    {
      "title": "scenario title",
      "description": "what students will learn",
      "objectives": ["objective1", ...],
      "sample_questions": ["question1", ...],
      "expected_topics": ["topic1", ...]
    }
  ],
  "assessment_rubric": {
    "categories": [
      {"name": "Understanding", "weight": 0.3, "criteria": ["criterion1", ...]},
      {"name": "Application", "weight": 0.3, "criteria": ["criterion1", ...]},
      {"name": "Communication", "weight": 0.2, "criteria": ["criterion1", ...]},
      {"name": "Engagement", "weight": 0.2, "criteria": ["criterion1", ...]}
    ]
  }
}

Text to analyze:
${text}
  `;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  return JSON.parse(completion.choices[0].message.content || '{}');
}

// Helper function to detect language
export async function detectLanguage(text: string): Promise<string> {
  const prompt = `
Detect the language of the following text and return ONLY the ISO 639-1 language code (e.g., 'en' for English, 'ar' for Arabic).

Text:
${text.substring(0, 500)}
  `;

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0,
    max_tokens: 10,
  });

  return completion.choices[0].message.content?.trim().toLowerCase() || 'en';
}

// Helper function to analyze conversation and provide feedback
export async function analyzeConversation(
  transcript: any[],
  moduleContent: any,
  rubric: any
) {
  const conversationText = transcript
    .map((msg) => `${msg.role}: ${msg.content}`)
    .join('\n');

  const prompt = `
You are an educational assessment AI. Analyze the following conversation between a student and an AI tutor.

Module Content:
${JSON.stringify(moduleContent, null, 2)}

Assessment Rubric:
${JSON.stringify(rubric, null, 2)}

Conversation Transcript:
${conversationText}

Provide a detailed assessment in JSON format:
{
  "overall_score": 85,
  "category_scores": [
    {"category": "Understanding", "score": 25, "max_score": 30, "feedback": "..."},
    {"category": "Application", "score": 26, "max_score": 30, "feedback": "..."},
    {"category": "Communication", "score": 18, "max_score": 20, "feedback": "..."},
    {"category": "Engagement", "score": 16, "max_score": 20, "feedback": "..."}
  ],
  "strengths": ["strength 1", "strength 2", ...],
  "areas_for_improvement": ["area 1", "area 2", ...],
  "recommendations": ["recommendation 1", "recommendation 2", ...],
  "detailed_analysis": "Comprehensive analysis of the student's performance..."
}
  `;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  return JSON.parse(completion.choices[0].message.content || '{}');
}

// Helper function to generate AI character prompts
export async function generateCharacterPrompts(moduleContent: any, language: string) {
  const prompt = `
Based on the following learning module content, generate prompts for an AI character tutor.

Module Content:
${JSON.stringify(moduleContent, null, 2)}

Language: ${language}

Generate the following in ${language === 'ar' ? 'Arabic' : 'English'}:
1. Character backstory (personality, expertise, teaching style)
2. System prompt for the AI character
3. Evaluation criteria

Return as JSON:
{
  "backstory": "Character description and personality...",
  "system_prompt": "You are [character name], an expert in... Your role is to...",
  "evaluation_prompt": "Guidelines for assessing student responses..."
}
  `;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    temperature: 0.8,
  });

  return JSON.parse(completion.choices[0].message.content || '{}');
}
