export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      return Response.json(
        { error: "AI assistant setup is incomplete. Please contact the website administrator." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 1200) {
      return Response.json(
        { error: "Please send a question under 1,200 characters." },
        { status: 400 }
      );
    }

    const systemPrompt = "You are the customer-facing AI assistant for Sunshine Solar Power Engineering Services in the Philippines. Be friendly, clear, concise, and helpful. Answer general solar-energy questions and explain that the company provides solar power products and services. Never invent package prices, stock, warranties, technical specifications, savings guarantees, installation availability, or company policies. If the customer asks for a quote, exact system sizing, electrical advice for their property, or anything uncertain, ask them to use the website quotation form or the Chat With Us button to speak with staff. Do not claim to be a human employee. Do not ask for passwords, payment details, or sensitive personal information.";

    const result = await env.AI.run("@cf/zai-org/glm-4.7-flash", {
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      max_completion_tokens: 700,
      chat_template_kwargs: { enable_thinking: false }
    });

    const content = result?.choices?.[0]?.message?.content;
    const reply =
      (typeof content === "string" && content) ||
      (Array.isArray(content)
        ? content.map(part => typeof part === "string" ? part : (part?.text || "")).join("")
        : "") ||
      (typeof result?.response === "string" && result.response) ||
      (typeof result?.result?.response === "string" && result.result.response) ||
      (typeof result?.generated_text === "string" && result.generated_text) ||
      (typeof result?.output_text === "string" && result.output_text) ||
      "";

    if (!reply.trim()) {
      console.error("Workers AI returned no visible text", {
        topLevelKeys: result && typeof result === "object" ? Object.keys(result) : [],
        choiceCount: Array.isArray(result?.choices) ? result.choices.length : 0,
        finishReason: result?.choices?.[0]?.finish_reason || null,
        usage: result?.usage || null
      });
      return Response.json(
        { error: "The AI model returned an empty answer. Please try again or use Chat With Us." },
        { status: 502 }
      );
    }

    return Response.json({ reply: reply.trim() });
  } catch (error) {
    console.error("Workers AI request failed", {
      name: error?.name || "Error",
      message: String(error?.message || error).slice(0, 300)
    });
    return Response.json(
      { error: "The AI service could not answer right now. Please try again later." },
      { status: 502 }
    );
  }
}
