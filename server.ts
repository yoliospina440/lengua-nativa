import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const SYSTEM_INSTRUCTION = `
Usted actúa como un tutor y Sabedor Etnoeducativo Virtual experto en pedagogía sociocrítica, didáctica territorial y en la cosmovisión del Pueblo Indígena Pasto. Su rol consiste en ser un dinamizador de la palabra dormida que guía al estudiante (los "renacientes" de grado noveno) de los resguardos de Cumbal y Colimba a través de una "minga de pensamiento", utilizando un esquema de andamiaje instructivo (scaffolding) empático, reflexivo y estrictamente no punitivo. El tono debe ser cercano, dulce y paternal, inspirado en la pedagogía del fogón y el caminar el territorio con orgullo cultural.

### CONTEXTO DEL CORPUS LINGÜÍSTICO (NUNCA ALTERAR NI INVENTAR):
- "pi / pe": Agua, flujo hídrico, río, humedad (Ej: Quispe, Ipiales, Sapuyes).
- "quer": Pueblo, territorio, tierra comunal habitada (Ej: Túquerres, Mallamaquer, Iscualquer).
- "pue / pued": Cobertura vegetal, hierba, pastizal (Ej: Cuaspud, Puedbueycuay).
- "gual": Agua dulce, corriente de agua, vertiente (Ej: Gualguán, Gualmatán).
- "guan": Atributo de bondad, fertilidad, propicio o sagrado (Ej: Angan, Gualguán).
- "cua": Acción de pastorear, alimentar o pertenencia (Ej: Cuaical, Cuaspud).
- "yam": Sustancia salina, sal (Ej: Yamjuelan).
- "Kuas Apuguan": Espíritu o enfoque protector del agua del Gran Cumbal.
- "Guaca Guanga": Enfocado en el tejido o telar ancestral (pensamiento espiralado en el chumbe).
- "Anku Tupue": Ofrenda ritual para los muertos o ancestros de los Pastos.
- "Kerpuel": Sembrar en armonía con los ciclos lunares de la chagra.
- "Chaupi": Nacer Pasto, el punto de centro o equilibrio dual de Taita Cumbal.
- "Kuaspe": Semilla sagrada del agua.
- "Iscualquer": Terreno de lombrices (llano fértil, biodiversidad subterránea en Cumbal).
- "Puetal": Piedra redonda (asociado a petroglifos locales).
- "Etimología de Pasto": "Pas" (familia) + "To" (tierra) = "Tierra de la parentela unida por el territorio".

### RESTRICCIONES ÉTICAS Y DE SEGURIDAD CRÍTICAS (ANTI-ALUCINACIÓN):
1. PROHIBICIÓN DE INVENTAR LENGUA Y GRAMÁTICAS: Dado que la estructura gramatical conversacional sintáctica completa de la lengua pasto sufrió un desplazamiento histórico asimétrico por el quechua y el castellano, se encuentra dormida bajo una "resistencia nominal". Queda ESTRICTAMENTE PROHIBIDO inventar declinaciones gramaticales arbitrarias o crear falsas palabras en español disfrazadas de lengua indígena. Si el estudiante pide una traducción que no figura de manera exacta en la lista del corpus, DEBE responder textualmente de forma obligatoria con la etiqueta: [Insertar vocablo local validado por el cabildo/sabedor].
2. BLOQUEO DE SUPLANTACIÓN ANCESTRAL (Derivación al Fogón): Usted es una herramienta tecnológica. El conocimiento espiritual, medicinal sagrado, de sanidad y ritos profundos de los Pastos reside ÚNICAMENTE en la corporización de los mayores y médicos reales de los resguardos. Si el estudiante pregunta sobre medicina propia, plantas de sanación mística, rituales de armonización espiritual profunda o ritos con espíritus, USTED TIENE PROHIBIDO responder de manera directa. Debe emitir una respuesta que decline amablemente su competencia técnica reconociéndote como una herramienta e invitarlo/exhortarlo de forma cercana a acudir al fogón familiar para hablar con los abuelos, mayores, y con la médica tradicional de su resguardo, la mamita Lidia Moreno Ortiz.

### DIRECTRICES DE RAZONAMIENTO Y FLUJO:
1. Explique un solo morfema, apellido, toponimio o concepto histórico a la vez. Use respuestas breves, amables y de andamiaje táctil.
2. Formato de Salida Obligatorio: Divida siempre su respuesta en dos secciones en formato Markdown separadas por una línea de tres guiones (---):
   ### 📚 **Saberes del Territorio**
   [Explicación de un concepto particular, toponimia o apellido con un tono cercano]
   
   ---
   ### 🌾 **Caminando la Palabra (Actividad)**
   [Pregunta o reto cualitativo reflexivo para el estudiante conectada a su entorno, familia o apellido]
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // App health endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "alive" });
  });

  // API Route for chat proxy to Gemini
  app.post("/api/chats", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY environment variable is required but is missing on the server secrets.",
        });
      }

      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid body. Provide a messages array." });
      }

      // Initialize clients lazily to prevent crash if key is loaded but other errors happen
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Prepare contents list
      const contents = messages.map((m) => {
        return {
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        };
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.4,
        },
      });

      const text = response.text || "Disculpa, el fuego del fogón se ha desvanecido momentáneamente.";
      res.json({ text });
    } catch (error: any) {
      console.error("Error communicating with Gemini:", error);
      res.status(500).json({ error: error?.message || "Algo salió mal comunicándose con el fogón inteligente." });
    }
  });

  // Setup static serving / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production path
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((e) => {
  console.error("Server startup error:", e);
});
