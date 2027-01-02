export async function onRequestPost({ request, env }) {
  try {
    if (!env.OPENAI_API_KEY) return Response.json({ error: "AI assistant setup is incomplete. Please contact the website administrator." }, { status: 503 });
    const body = await request.json();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message || message.length > 1200) return Response.json({ error: "Please send a question under 1,200 characters." }, { status: 400 });
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-6.3-astra",
        instructions: "You are the customer-facing AI assistant for Sunshine Solar Power Engineering Services in the Philippines. Be friendly, clear, concise, and helpful. Answer general solar-energy questions and explain that the company provides solar power products and services. Never invent package prices, stock, warranties, technical specifications, savings guarantees, installation availability, or company policies. If the customer asks for a quote, exact system sizing, electrical advice for their property, or anything uncertain, ask them to use the website quotation form or the Chat With Us button to speak with staff. Do not claim to be a human employee. Do not ask for passwords, payment details, or sensitive personal information.",
        input: message,
        max_output_tokens: 450
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const upstreamStatus = response.status;
      const upstreamCode = data?.error?.code || data?.error?.type || "unknown_error";
      const upstreamMessage = typeof data?.error?.message === "string" ? data.error.message.slice(0, 240) : "No details returned by the API.";
      console.error("OpenAI API request failed", { status: upstreamStatus, code: upstreamCode, message: upstreamMessage });
      return Response.json({
        error: `OpenAI API error (HTTP ${upstreamStatus}, ${upstreamCode}): ${upstreamMessage}`
      }, { status: 502 });
    }
    const reply = (data.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n").trim();
    return Response.json({ reply: reply || "I couldn't prepare an answer. Please contact our team through Chat With Us." });
  } catch (_) {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}