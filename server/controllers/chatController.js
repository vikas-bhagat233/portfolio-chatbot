const Conversation = require("../models/Conversation");
const { getAiResponse } = require("../services/aiService");
const { preprocessText } = require("../utils/nlpProcessor");

exports.chatWithBot = async (req, res) => {
  try {
    const { message } = req.body;
    const cleanMessage = preprocessText(message);

    const aiReply = await getAiResponse(cleanMessage);

    const convo = new Conversation({
      userMessage: message,
      botReply: aiReply
    });

    await convo.save();

    return res.json({ reply: aiReply });
  } catch (error) {
    console.error("chatWithBot error:", error?.message || error);
    return res.status(500).json({ error: "AI service error", details: error?.message });
  }
};
