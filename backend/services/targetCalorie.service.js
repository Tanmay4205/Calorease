export const calculateTargetsWithAI = async ({
height,
weight,
targetWeight,
}) => {
const prompt = `
You are a nutrition expert.


User:
Height: ${height} cm
Weight: ${weight} kg
Target weight: ${targetWeight} kg


Return ONLY valid JSON. No explanation.
{
"targetCalories": number,
"proteinTarget": number,
"carbsTarget": number,
"fatTarget": number
}
`;


const res = await fetch(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent`,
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


const data = await res.json();


if (data.error) {
console.error("Gemini API error:", data.error);
throw new Error("AI service unavailable");
}


const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!text) {
throw new Error("Empty AI response");
}


try {
const clean = text.replace(/```json|```/g, "").trim();
return JSON.parse(clean);
} catch (err) {
console.error("Invalid JSON from Gemini:", text);
throw new Error("AI returned invalid data");
}
};