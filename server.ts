import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/generate-summary", async (req, res) => {
    try {
      const { experienceLevel, targetRole, skills } = req.body;
      const prompt = `Write a professional resume summary for a ${experienceLevel} ${targetRole}. 
      Key skills to highlight: ${skills}. 
      Keep it between 3-4 sentences. Make it impactful and ATS friendly.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      res.json({ summary: response.text });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate summary" });
    }
  });

  app.post("/api/rewrite-bullet", async (req, res) => {
    try {
      const { originalBullet } = req.body;
      const prompt = `Rewrite this resume bullet point to make it more professional, impactful, and ATS-friendly. Use strong action verbs. Return ONLY the rewritten bullet point, no introduction.
      Original: ${originalBullet}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      res.json({ bullet: response.text });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to rewrite bullet" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
