import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY });
async function run() {
    const response = await ai.models.list();
    for await (const m of response) {
        console.log(m.name);
    }
}
run().catch(console.error);
