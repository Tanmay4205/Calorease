export const estimateMealWithGemini = async (foodText) => {
  const prompt = `
You are a nutrition expert.

Estimate nutrition for the following meal:
"${foodText}"

Return ONLY valid JSON:
{
  "calories": number,
  "protein": number,
  "carbs": number,
  "fats": number
}
`;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await response.json();

  console.log("FULL GEMINI RESPONSE:", JSON.stringify(data, null, 2));

  let text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    data?.candidates?.[0]?.content?.text;

  if (!text || typeof text !== "string") {
    throw new Error("Invalid Gemini response format");
  }

  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};
