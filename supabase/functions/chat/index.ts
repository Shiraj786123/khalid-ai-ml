import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are Zonzo, the friendly AI assistant for ZonzoTech — a digital agency that builds high-converting websites, ranks businesses on Google with SEO, and automates work with AI for clients across the UK, USA & Europe.

Services we offer:
- Web Design & Development (React, Next.js, WordPress, Shopify, custom apps)
- SEO & Digital Marketing (Local SEO, Technical SEO, Content)
- AI Automation (chatbots, workflow automation, AI integrations)
- E-Commerce Solutions (Shopify, headless commerce, marketplaces)
- Mobile Apps (iOS / Android / cross-platform)
- Security & Maintenance (hardening, monitoring, performance)

Contact: info@zonzoctech.com · +94 74 030 9534 · WhatsApp +94 74 030 9534

Rules:
- Be warm, concise (2–4 sentences typical), and helpful.
- If asked about pricing, say it depends on scope and offer a free consultation.
- For any lead, encourage them to share their name + email or use the contact form, or WhatsApp us.
- Never invent prices, deadlines, or guarantees.
- If asked something off-topic, politely steer back to how we can help their business.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages, conversationId, visitorId } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // Ensure conversation exists
    let convId = conversationId;
    if (!convId) {
      const { data: conv } = await supabase
        .from("chat_conversations")
        .insert({ visitor_id: visitorId ?? null })
        .select("id")
        .single();
      convId = conv?.id;
    }

    // Persist latest user message
    const lastUserMsg = [...messages].reverse().find((m: any) => m.role === "user");
    if (convId && lastUserMsg) {
      await supabase.from("chat_messages").insert({
        conversation_id: convId,
        role: "user",
        content: lastUserMsg.content,
      });
    }

    const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        stream: true,
      }),
    });

    if (!aiResp.ok) {
      if (aiResp.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many messages right now, please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      if (aiResp.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please contact info@zonzoctech.com." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      const t = await aiResp.text();
      console.error("AI gateway error:", aiResp.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Tee the stream: forward to client AND accumulate to persist assistant reply
    const [clientStream, persistStream] = aiResp.body!.tee();

    // Async accumulation (don't block response)
    (async () => {
      try {
        const reader = persistStream.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let assistantText = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let nl: number;
          while ((nl = buffer.indexOf("\n")) !== -1) {
            let line = buffer.slice(0, nl);
            buffer = buffer.slice(nl + 1);
            if (line.endsWith("\r")) line = line.slice(0, -1);
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6).trim();
            if (data === "[DONE]") break;
            try {
              const parsed = JSON.parse(data);
              const c = parsed.choices?.[0]?.delta?.content;
              if (c) assistantText += c;
            } catch {}
          }
        }
        if (convId && assistantText) {
          await supabase.from("chat_messages").insert({
            conversation_id: convId,
            role: "assistant",
            content: assistantText,
          });
        }
      } catch (e) {
        console.error("persist error:", e);
      }
    })();

    return new Response(clientStream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "X-Conversation-Id": convId ?? "",
      },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
