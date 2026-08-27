export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { query } = req.body || {};

    if (!query || typeof query !== "string") {
      return res.status(400).json({
        error: "A movie search query is required.",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is not configured.",
      });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a movie recommendation assistant.

The user wants movie recommendations based on:

"${query}"

Recommend several movies that match the request.

For each recommendation, give:
- Movie title
- Release year
- A short reason why it matches

Keep the response concise and useful.`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);

      const googleMessage =
        data?.error?.message ||
        data?.error?.status ||
        "Unknown Gemini API error";

      return res.status(response.status).json({
        error: `Gemini error: ${googleMessage}`,
      });
    }

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    if (!text) {
      return res.status(500).json({
        error: "Gemini returned an empty response.",
      });
    }

    return res.status(200).json({
      result: text,
    });
  } catch (error) {
    console.error("Server error:", error);

    return res.status(500).json({
      error: `Server error: ${error.message || "Unknown error"}`,
    });
  }
}