const Groq = require("groq-sdk");
require("dotenv").config({ override: true });
const { about, projects, education, skills, contact } = require("../../shared/portfolioData");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.getAiResponse = async (message) => {
  try {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("Missing GROQ_API_KEY in environment");
    }
    // Build a concise knowledge base string
    const kb = [
      `About: ${about}`,
      "\nProjects:",
      ...projects.map((p, idx) => `- ${p.title}${p.timeline ? ` (${p.timeline})` : ""}${p.org ? ` — ${p.org}` : ""}: ${p.desc}${p.highlights && p.highlights.length ? `\n  Highlights: ${p.highlights.map(h => `• ${h}`).join("; ")}` : ""}`),
      "\nEducation:",
      ...education.map((e) => `- ${e.institution}${e.degree ? ` — ${e.degree}` : ""}${e.timeline ? ` (${e.timeline})` : ""}${e.grade ? ` | Grade: ${e.grade}` : ""}${e.skills && e.skills.length ? ` | Skills: ${e.skills.join(", ")}` : ""}`),
      "\nSkills:",
      ...Object.entries(skills).map(([k, arr]) => `- ${k}: ${arr.join(", ") || "(none)"}`),
      `\nContact: phone ${contact.phone}, email ${contact.email}`,
    ].join("\n");

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: [
            "You are a helpful portfolio assistant for a developer portfolio.",
            "Answer concisely in clean Markdown.",
            "Prefer short bullets, bold labels, and 1-2 sentence paragraphs.",
            "When appropriate, use lists for skills, steps, and highlights.",
            "Avoid emojis unless the user includes them.",
            "If code is needed, use fenced code blocks with a language tag.",
            "Critically important: Only use the information in the Portfolio Knowledge Base below. If the answer isn't present, reply: 'I don't have that information yet.'",
          ].join(" \n"),
        },
        { role: "system", content: `Portfolio Knowledge Base\n---\n${kb}` },
        {
          role: "user",
          content: message,
        },
      ],
      model: "llama-3.1-8b-instant",
    });

    return chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";
  } catch (err) {
    try {
      const details = typeof err === "object" ? JSON.stringify(err) : String(err);
      console.error("Groq API error details:", details);
    } catch {}
    console.error("Groq API error:", err?.message || err);
    return "Sorry, the AI service is currently unavailable. Please try again later.";
  }
};
