import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY;
// Initialize with a dummy key if not present to avoid immediate crash, but calls will fail/mocked.
const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

const TONES = [
  "Sophisticated and warm",
  "Exciting and energetic",
  "Poetic and metaphorical",
  "Concise and professional",
  "Whimsical and bookish"
];

export const generateFeatureDescription = async (featureTitle: string, variant: boolean = false): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning static mock data.");
    const mocks = [
        `Experience the power of ${featureTitle} with our cutting-edge technology designed to enhance your reading journey.`,
        `Unlock new possibilities with ${featureTitle}, crafted for the modern reader.`,
        `Redefine how you read with ${featureTitle} — simple, elegant, and powerful.`
    ];
    return mocks[Math.floor(Math.random() * mocks.length)];
  }

  // Pick a random tone if variant is true to ensure diversity
  const tone = variant ? TONES[Math.floor(Math.random() * TONES.length)] : TONES[0];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, engaging description (under 35 words) for a feature called "${featureTitle}" in a book reading app. Tone: ${tone}. Avoid starting with "This feature".`,
    });
    return response.text ? response.text.trim() : "Experience this amazing feature.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Discover a new way to interact with your favorite books through our innovative features.";
  }
};

export const generateReadingPersona = async (genres: string[], recentBooks: string[]): Promise<{ title: string; description: string }> => {
  if (!apiKey) {
      // Mock fallback
      return {
          title: "The Analog Archivist",
          description: "You appreciate the classics and the tangible feel of stories, organizing your reading life with meticulous care."
      };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze a reader who likes these genres: ${genres.join(', ')} and recently read these books: ${recentBooks.join(', ')}. Create a creative 'Reading Persona' title (max 4 words) and a description (max 25 words) explaining their reading style.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
            }
        }
      }
    });
    
    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Persona Error:", error);
    return {
        title: "The Undefined Reader",
        description: "Your reading habits are currently a mystery to the algorithm."
    };
  }
};