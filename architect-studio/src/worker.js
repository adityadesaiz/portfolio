const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return json({ ok: true, app: "architect-studio", aiConfigured: Boolean(env.GEMINI_API_KEY) });
    }

    if (url.pathname === "/api/ai") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      if (!env.GEMINI_API_KEY) {
        return json(
          { error: "Gemini is not configured yet. Add the GEMINI_API_KEY Worker secret from Google AI Studio." },
          501,
        );
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "Invalid JSON body" }, 400);
      }

      const prompt = String(body.prompt || "").slice(0, 8000).trim();
      if (!prompt) return json({ error: "Prompt is required" }, 400);

      const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 900 },
        }),
      });

      if (!upstream.ok) {
        return json({ error: `Gemini request failed with status ${upstream.status}` }, 502);
      }

      const data = await upstream.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n").trim() ||
        "Gemini returned no text.";
      return json({ text, model });
    }

    return env.ASSETS.fetch(request);
  },
};
