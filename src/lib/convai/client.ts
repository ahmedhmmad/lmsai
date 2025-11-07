// Convai API client utilities

const CONVAI_API_BASE = 'https://api.convai.com/character';

interface CreateCharacterParams {
  characterName: string;
  backstory: string;
  voiceType?: string;
  languageCode?: string;
}

interface CreateKnowledgeBankParams {
  characterId: string;
  documents: Array<{
    title: string;
    content: string;
  }>;
}

// Create a new Convai character
export async function createConvaiCharacter(params: CreateCharacterParams) {
  const apiKey = process.env.NEXT_PUBLIC_CONVAI_API_KEY;

  if (!apiKey) {
    throw new Error('Convai API key not configured');
  }

  const response = await fetch(`${CONVAI_API_BASE}/create`, {
    method: 'POST',
    headers: {
      'CONVAI-API-KEY': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      charName: params.characterName,
      backstory: params.backstory,
      voiceType: params.voiceType || 'MALE',
      languageCode: params.languageCode || 'en',
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create character: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

// Update character backstory
export async function updateCharacterBackstory(
  characterId: string,
  backstory: string
) {
  const apiKey = process.env.NEXT_PUBLIC_CONVAI_API_KEY;

  const response = await fetch(`${CONVAI_API_BASE}/update`, {
    method: 'POST',
    headers: {
      'CONVAI-API-KEY': apiKey!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      charID: characterId,
      backstory: backstory,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to update character: ${response.statusText}`);
  }

  return await response.json();
}

// Add knowledge to character
export async function addCharacterKnowledge(params: CreateKnowledgeBankParams) {
  const apiKey = process.env.NEXT_PUBLIC_CONVAI_API_KEY;

  // Convai expects knowledge documents to be added one at a time or as a batch
  const response = await fetch(`${CONVAI_API_BASE}/knowledge-bank/create`, {
    method: 'POST',
    headers: {
      'CONVAI-API-KEY': apiKey!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      charID: params.characterId,
      documents: params.documents,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to add knowledge: ${response.statusText}`);
  }

  return await response.json();
}

// Add actions/capabilities to character
export async function addCharacterActions(
  characterId: string,
  actions: Array<{ name: string; description: string }>
) {
  const apiKey = process.env.NEXT_PUBLIC_CONVAI_API_KEY;

  const response = await fetch(`${CONVAI_API_BASE}/actions/create`, {
    method: 'POST',
    headers: {
      'CONVAI-API-KEY': apiKey!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      charID: characterId,
      actions: actions,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to add actions: ${response.statusText}`);
  }

  return await response.json();
}

// Get character details
export async function getCharacter(characterId: string) {
  const apiKey = process.env.NEXT_PUBLIC_CONVAI_API_KEY;

  const response = await fetch(`${CONVAI_API_BASE}/get?charID=${characterId}`, {
    method: 'GET',
    headers: {
      'CONVAI-API-KEY': apiKey!,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get character: ${response.statusText}`);
  }

  return await response.json();
}

// Create a complete module character with knowledge
export async function createModuleCharacter(
  moduleName: string,
  moduleContent: any,
  languageCode: string = 'en'
) {
  try {
    // Step 1: Create the character
    const characterData = await createConvaiCharacter({
      characterName: `${moduleName} Tutor`,
      backstory: moduleContent.ai_prompts?.character_backstory ||
        `I am an expert tutor for ${moduleName}. I help students learn through interactive conversations.`,
      voiceType: 'MALE', // or 'FEMALE' based on preference
      languageCode: languageCode,
    });

    const characterId = characterData.charID;

    // Step 2: Add knowledge base
    const knowledgeDocuments = [
      {
        title: `${moduleName} - Core Content`,
        content: JSON.stringify({
          objectives: moduleContent.learning_objectives,
          concepts: moduleContent.key_concepts,
          vocabulary: moduleContent.vocabulary,
        }),
      },
      {
        title: `${moduleName} - Teaching Guidelines`,
        content: moduleContent.ai_prompts?.system_prompt ||
          'Guide students through the material using the Socratic method.',
      },
    ];

    await addCharacterKnowledge({
      characterId,
      documents: knowledgeDocuments,
    });

    // Step 3: Add actions/capabilities
    const actions = [
      {
        name: 'explain_concept',
        description: 'Explain a key concept from the module',
      },
      {
        name: 'provide_example',
        description: 'Provide an example to illustrate a concept',
      },
      {
        name: 'ask_question',
        description: 'Ask the student a question to check understanding',
      },
      {
        name: 'give_feedback',
        description: 'Provide feedback on student responses',
      },
    ];

    await addCharacterActions(characterId, actions);

    return {
      characterId,
      characterName: `${moduleName} Tutor`,
      success: true,
    };
  } catch (error) {
    console.error('Error creating module character:', error);
    throw error;
  }
}

// Client-side hook for using Convai in components
export function useConvaiClient() {
  if (typeof window === 'undefined') {
    return null;
  }

  // This will be initialized in the component
  // using the convai-web-sdk package
  return {
    initializeConvai: (characterId: string) => {
      // Convai SDK initialization will happen in React components
      // This is a placeholder for the pattern
      console.log('Initializing Convai for character:', characterId);
    },
  };
}
