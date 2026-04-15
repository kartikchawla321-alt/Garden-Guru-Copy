import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const schema = {
    type: "ARRAY",
    items: {
        type: "OBJECT",
        properties: {
            id: { type: "NUMBER" },
            name: { type: "STRING" },
            category: { type: "STRING", description: "Herbs, Flowers, Vegetables, Fruits, or Succulents" },
            tag: { type: "STRING" },
            image: { type: "STRING", description: "Unsplash URL e.g. https://images.unsplash.com/photo-..." },
            seasonal: { type: "STRING" },
            climate: { type: "STRING", description: "Tropical, Temperate, Arid, Mediterranean, Cool" },
            water: { type: "STRING", description: "Low, Moderate, High" },
            sunlight: { type: "STRING", description: "Full sun, Partial, Shade" },
            zone: { type: "STRING" },
            location: { type: "STRING", description: "Indoor, Outdoor, Balcony" },
            soil: { type: "STRING", description: "Loamy, Sandy, Clay, Well-drained" }
        },
        required: ["id", "name", "category", "tag", "image", "seasonal", "climate", "water", "sunlight", "zone", "location", "soil"]
    }
};

async function generateBatch(startId, theme, retries = 3) {
    const prompt = `Generate a JSON array of 50 diverse ${theme} plants from around the world (especially focusing on India). 
Start the ID counter at ${startId}. 
You must strictly follow the schema. 
Make sure real keywords are used for filtering:
- climate MUST be one of: Tropical, Temperate, Arid, Mediterranean, Cool.
- water MUST be one of: Low, Moderate, High.
- sunlight MUST be one of: Full sun, Partial, Shade.
- location MUST be one of: Indoor, Outdoor, Balcony.
- soil MUST be one of: Loamy, Sandy, Clay, Well-drained.
- Use distinct, real unsplash image URLs if possible, or high quality placeholders.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
            }
        });

        return JSON.parse(response.text);
    } catch (e) {
        if (retries > 0) {
            console.log(`Failed. Retrying... (${retries} left) Error: ${e.message}`);
            await new Promise(r => setTimeout(r, 6000));
            return generateBatch(startId, theme, retries - 1);
        }
        throw e;
    }
}

async function main() {
    console.log("Starting generation...");
    let allPlants = [];

    const themes = [
        "native Indian vegetables and fruits",
        "popular Indian medicinal herbs and spices",
        "global beautiful flowering plants",
        "global and Indian succulents and indoor plants",
        "exotic fruits and versatile regional vegetables",
        "mix of popular home garden plants and outdoor wonders"
    ];

    try {
        for (let i = 0; i < 6; i++) {
            console.log(`Generating batch ${i + 1}/6: ${themes[i]}...`);
            const batch = await generateBatch(allPlants.length + 1, themes[i]);
            allPlants = allPlants.concat(batch);
            console.log(`Successfully generated ${batch.length} plants in this batch. Total: ${allPlants.length}`);
            // Small delay to prevent rate limits
            await new Promise(r => setTimeout(r, 4000));
        }

        const fileContent = `const plantsData = ${JSON.stringify(allPlants, null, 2)};\n\nexport default plantsData;\n`;
        const outputPath = path.join(__dirname, "src/features/plantAI/data/plantsData.js");
        fs.writeFileSync(outputPath, fileContent);
        
        console.log(`Successfully wrote ${allPlants.length} plants to ${outputPath}`);
    } catch (err) {
        console.error("Error generating plants:", err);
    }
}

main();
