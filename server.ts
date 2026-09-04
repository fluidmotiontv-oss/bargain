import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import compression from "compression";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable gzip/deflate response compression for high performance
app.use(compression());
app.use(express.json({ limit: "1mb" }));

// Basic security and performance response headers
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  next();
});

// Lazy Gemini client initialization
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in the environment.");
    }
    genAIClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIClient;
}

// Health check endpoint for Cloud Run container probes
app.get("/api/health", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// AI Copywriting generator endpoint
app.post("/api/generate-copy", async (req, res) => {
  try {
    const { section, tone, audience, coreIdea, currentCopy } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(400).json({
        error: "GEMINI_API_KEY is not set. Please provide your Gemini API key in Settings > Secrets to unlock live AI copy generation, or use the pre-crafted high-converting copy presets."
      });
    }

    const ai = getGenAI();

    const systemPrompt = `You are an elite, world-class direct response copywriter and brand philosopher specializing in digital sovereignty, ultradian focus systems (like the 54-minute hour D9 clock), and high-converting micro-SaaS landing pages.
Your client is Tim / Fluid Motion TV selling "The Sovereign Toolkit" ($27 one-time access).
The core philosophy:
- Escaping the industrial 24-hour factory clock trap
- 54-minute focus arcs aligned with human ultradian rhythms (the D9 Clock & Apex periods)
- The 90/9/1 Sovereign Split (governance & compounding creative sovereignty)
- Tangible digital toolkit: Live D9 Clock & widget, 9-Cycle Sovereign Calendar, Apex Ritual protocols, Time Converter, and Sovereign Dashboard templates.
- Tone archetype requested: ${tone || "Sovereign Philosopher + High-Converting Direct Response"}.
- Target Audience: ${audience || "Creators, developers, solo founders, and deep-work operators burned out by standard 60-minute calendar schedules"}.

Task: Write persuasive, captivating, high-converting copy for the section: "${section || "hero"}".
Specific prompt or seed idea: "${coreIdea || "Compel the reader to reclaim their focus and invest $27"}"
Current copy reference: "${currentCopy || ""}"

Format response cleanly with 3 distinct options/variations:
1. Variation A (Direct & Visceral)
2. Variation B (Philosophical & Elevating)
3. Variation C (Analytical & High ROI)

For each variation, include:
- Headline
- Subheadline / Hook
- Body / Bullets (or call-to-action text)
Keep the copy crisp, authentic, and free of generic AI clichés.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: systemPrompt,
    });

    const generatedText = response.text || "";
    return res.json({ result: generatedText });
  } catch (error: any) {
    console.error("Copy generation error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to generate copy from Gemini API."
    });
  }
});

// Dedicated route for standalone D9 Enigma Healer instrument
app.get(["/healer", "/healer/index.html"], (_req, res) => {
  const isProd = process.env.NODE_ENV === "production";
  const filePath = isProd
    ? path.join(process.cwd(), "dist", "healer", "index.html")
    : path.join(process.cwd(), "public", "healer", "index.html");
  res.sendFile(filePath);
});

async function startServer() {
  const distPath = path.join(process.cwd(), "dist");

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve hashed static assets with immutable long-term caching
    app.use(
      "/assets",
      express.static(path.join(distPath, "assets"), {
        maxAge: "1y",
        immutable: true,
      })
    );

    // Serve other static files
    app.use(
      express.static(distPath, {
        maxAge: "1h",
        index: false,
      })
    );

    // SPA fallback: always serve index.html with no-cache so updates propagate immediately
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Sovereign Toolkit Server running on http://0.0.0.0:${PORT}`);
  });

  // Graceful shutdown handling for Cloud Run container lifecycle
  const gracefulShutdown = (signal: string) => {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      console.log("HTTP server closed.");
      process.exit(0);
    });

    // Force shutdown after 10s if connections linger
    setTimeout(() => {
      console.error("Could not close connections in time, forcefully shutting down");
      process.exit(1);
    }, 10000);
  };

  process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
  process.on("SIGINT", () => gracefulShutdown("SIGINT"));
}

startServer();
