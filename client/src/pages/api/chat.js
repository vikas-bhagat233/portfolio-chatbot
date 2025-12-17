export default async function handler(req, res) {
  try {
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error || "Backend error" });
    }
    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({ error: "Chat service unavailable. Please try again shortly." });
  }
}
