import { GoogleGenAI, Type } from "@google/genai";
import Anthropic from '@anthropic-ai/sdk';

const plantReportSchema = {
    type: "ARRAY",
    items: {
        type: "OBJECT",
        properties: {
            plantName: {
                type: "STRING",
                description: "The name of the plant recommended for the user location",
            },
            plantDescription: {
                type: "STRING",
                description: "A brief description of the plant and why it suits the location",
            },
            plantClimate: {
                type: "STRING",
                description: "The climate requirements for this plant",
            },
            plantLocation: {
                type: "STRING",
                description: "Specific ideal location spot (e.g., Indoor, Balcony, Backyard)",
            },
            plantSoilType: {
                type: "STRING",
                description: "Recommended soil type",
            },
            plantCareType: {
                type: "STRING",
                description: "Maintenance level. MUST BE EXACTLY ONE OF: Low Maintenance, Moderate Maintenance, or High Maintenance",
            },
            plantSurvivalScore: {
                type: "NUMBER",
                description: "Estimated survival score (0-100) based on location",
            },
            plantWaterRequirement: {
                type: "STRING",
                description: "Watering frequency and volume",
            },
            plantSunlightRequirement: {
                type: "STRING",
                description: "Sunlight exposure needs",
            },
            category: {
                type: "STRING",
                description: "Category of the plant (e.g., Herbs, Flowers, Vegetables, Fruits, Succulents)",
            },
            seasonal: {
                type: "STRING",
                description: "Seasonal type (e.g., Annual, Perennial, Summer, Winter)",
            },
            tag: {
                type: "STRING",
                description: "A short, catchy tag for the plant (e.g., Easy to grow, Fast growing)",
            }
        },
        required: [
            "plantName",
            "plantDescription",
            "plantClimate",
            "plantLocation",
            "plantSoilType",
            "plantCareType",
            "plantSurvivalScore",
            "plantWaterRequirement",
            "plantSunlightRequirement",
            "category",
            "seasonal",
            "tag"
        ],
    },
};

const plantCareSchema = {
    type: "OBJECT",
    properties: {
        climate: { type: "STRING" },
        watering: { type: "STRING" },
        soil: { type: "STRING" },
        pests: { type: "STRING" },
        tips: {
            type: "ARRAY",
            items: { type: "STRING" },
            minItems: 3,
            maxItems: 3
        },
        harvest: { type: "STRING" }
    },
    required: ["climate", "watering", "soil", "pests", "tips", "harvest"]
};

async function generatePlantReport({ userLocation }) {

    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const prompt = `You are a gardening expert. User Location: ${userLocation}. 
    Analyze the climate, typical soil, and environmental conditions of this location. 
    Generate a list of 8-10 diverse and suitable plants that can thrive there. 
    For each plant, provide detailed care information according to the schema. 
    Make sure the 'category' is one of: Herbs, Flowers, Vegetables, Fruits, Succulents.`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: plantReportSchema,
        }
    })

    const result = JSON.parse(response.text);
    return result;
}

async function generatePlantCare({ plantName, category }) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const prompt = `Give me a concise gardening care guide for ${plantName} (${category || 'General'}). Include:
    1. Best climate & temperature range
    2. Watering schedule & tips
    3. Soil requirements
    4. Common pests & diseases
    5. Top 3 growing tips
    6. Harvest/bloom time
    
    Respond as a JSON object matching the provided schema.`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: plantCareSchema,
        }
    })

    const result = JSON.parse(response.text);
    return result;
}

async function generateChatResponse({ message, history }) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    const systemPrompt = "You are a helpful and knowledgeable Garden Guru AI assistant. Focus ONLY on answering the user's immediate question. Do NOT bring up or answer previous questions from the chat history. Provide a succinct, expert answer. Keep responses friendly and encouraging. Use emojis where appropriate.";
    
    const contents = [
        { role: "user", parts: [{ text: systemPrompt }] },
        { role: "model", parts: [{ text: "Understood. I will focus only on answering the immediate question." }] }
    ];

    // We can include a limited history (last 2 interactions) just for conversational context,
    // but the system prompt is strictly instructing it to answer only the newest message.
    if (history && history.length > 0) {
        const recentHistory = history.slice(-4); // keep it very brief
        for (const msg of recentHistory) {
            if (msg.role === "user" || msg.role === "model") { 
               contents.push({ role: msg.role === "assistant" ? "model" : msg.role, parts: [{ text: msg.content }] });
            }
        }
    }

    // Push the newest message
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: contents,
    });

    return response.text;
}

export { generatePlantReport, generatePlantCare, generateChatResponse };
export default generatePlantReport;
