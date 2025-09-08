import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { db } from '../../../lib/db';

// Initialize the Google Generative AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    // Read the latest data from the database
    await db.read();
    const { intents } = db.data;

    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Create the list of intention names for the prompt
    const intentionNames = intents.map(i => i.name);

    let prompt = "Voici les intentions possibles : \n";
    prompt += intentionNames.join("\n");
    prompt += "\n\nVoici le message : \n";
    prompt += message;
    prompt += "\n\nQuelle est l'intention du message ? Si aucune n'est compatible, renvoie \"Aucune\".";

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const detectedIntentName = response.text().trim();

    //console.log("Intention détectée :", detectedIntentName);
    let responseText = "";
    const foundIntent = intents.find(i => i.name === detectedIntentName);

    if (foundIntent) {
      responseText = foundIntent.response;
    } else {
      responseText = "Nous avons bien reçu votre message. Un membre de notre équipe support va l'examiner et vous apportera une réponse personnalisée sous 24 heures.";
    }

    //console.log("La reponse envoyée est :", responseText);
    return NextResponse.json({ response: responseText });

  } catch (error) {
    console.error(error);
    // A more specific error might be useful here
    if (error instanceof Error && error.message.includes('ENOENT')) {
        return NextResponse.json({ error: 'Database file not found.' }, { status: 500 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}