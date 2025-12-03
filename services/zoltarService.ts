import { GoogleGenAI, Schema, Type } from "@google/genai";
import { FortuneResult, LanguageCode } from "../types";

const FALLBACK_FORTUNES: Record<LanguageCode, FortuneResult[]> = {
  es: [
    { message: "Tu deseo ha sido escuchado. Los astros se alinean a tu favor.", type: "GRANTED" },
    { message: "La niebla es espesa. Inténtalo de nuevo cuando la luna esté llena.", type: "MYSTERIOUS" },
    { message: "El destino tiene otros planes para ti. Ten paciencia.", type: "DENIED" },
    { message: "Lo que pides tiene un precio que quizás no quieras pagar.", type: "MYSTERIOUS" },
    { message: "¡Concedido! Pero recuerda, ten cuidado con lo que deseas.", type: "GRANTED" }
  ],
  en: [
    { message: "Your wish has been heard. The stars align in your favor.", type: "GRANTED" },
    { message: "The fog is thick. Try again when the moon is full.", type: "MYSTERIOUS" },
    { message: "Fate has other plans for you. Have patience.", type: "DENIED" },
    { message: "What you ask for comes with a price you may not want to pay.", type: "MYSTERIOUS" },
    { message: "Granted! But remember, be careful what you wish for.", type: "GRANTED" }
  ],
  fr: [
    { message: "Votre vœu a été entendu. Les étoiles s'alignent en votre faveur.", type: "GRANTED" },
    { message: "Le brouillard est épais. Réessayez quand la lune sera pleine.", type: "MYSTERIOUS" },
    { message: "Le destin a d'autres plans pour vous. Soyez patient.", type: "DENIED" },
    { message: "Ce que vous demandez a un prix que vous ne voudrez peut-être pas payer.", type: "MYSTERIOUS" },
    { message: "Accordé ! Mais n'oubliez pas, faites attention à ce que vous souhaitez.", type: "GRANTED" }
  ],
  it: [
    { message: "Il tuo desiderio è stato ascoltato. Le stelle si allineano a tuo favore.", type: "GRANTED" },
    { message: "La nebbia è fitta. Riprova quando la luna sarà piena.", type: "MYSTERIOUS" },
    { message: "Il destino ha altri piani per te. Abbi pazienza.", type: "DENIED" },
    { message: "Ciò che chiedi ha un prezzo che forse non vorrai pagare.", type: "MYSTERIOUS" },
    { message: "Concesso! Ma ricorda, fai attenzione a ciò che desideri.", type: "GRANTED" }
  ],
  zh: [
    { message: "你的愿望已被听到。星辰正为你排列。", type: "GRANTED" },
    { message: "迷雾重重。月圆之时再试一次。", type: "MYSTERIOUS" },
    { message: "命运对你另有安排。请耐心等待。", type: "DENIED" },
    { message: "你所要求的代价可能是你不想付出的。", type: "MYSTERIOUS" },
    { message: "已准许！但记住，小心许愿。", type: "GRANTED" }
  ],
  ru: [
    { message: "Твое желание услышано. Звезды сошлись в твою пользу.", type: "GRANTED" },
    { message: "Туман густой. Попробуй снова в полнолуние.", type: "MYSTERIOUS" },
    { message: "У судьбы на тебя другие планы. Имей терпение.", type: "DENIED" },
    { message: "То, о чем ты просишь, имеет цену, которую ты, возможно, не захочешь платить.", type: "MYSTERIOUS" },
    { message: "Исполнено! Но помни, будь осторожен со своими желаниями.", type: "GRANTED" }
  ]
};

const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  es: "Spanish",
  en: "English",
  fr: "French",
  it: "Italian",
  zh: "Simplified Chinese",
  ru: "Russian"
};

export const generateZoltarPrediction = async (name: string, wish: string, lang: LanguageCode): Promise<FortuneResult> => {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.warn("No API Key found, using fallback fortune.");
    return getRandomFallback(lang);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        message: {
          type: Type.STRING,
          description: `A short, mysterious fortune message (max 25 words) in ${LANGUAGE_NAMES[lang]}.`,
        },
        type: {
          type: Type.STRING,
          enum: ["GRANTED", "DENIED", "MYSTERIOUS"],
          description: "The category of the fortune.",
        },
      },
      required: ["message", "type"],
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Act as Zoltar, the animatronic fortune teller. 
      The user "${name}" has made the following wish: "${wish}".
      
      Decide randomly if the wish is granted, denied, or if the answer is mysterious.
      Write a cryptic, archaic, and atmospheric response in ${LANGUAGE_NAMES[lang]}. 
      Your response should vaguely reference the nature of their wish without repeating it directly.
      Do not be too negative, but be dramatic.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 1.2, // High temperature for randomness
      },
    });

    if (response.text) {
      const result = JSON.parse(response.text) as FortuneResult;
      return result;
    }
    
    return getRandomFallback(lang);

  } catch (error) {
    console.error("Zoltar creation failed:", error);
    return getRandomFallback(lang);
  }
};

const getRandomFallback = (lang: LanguageCode): FortuneResult => {
  const fortunes = FALLBACK_FORTUNES[lang] || FALLBACK_FORTUNES.es;
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  return fortunes[randomIndex];
};