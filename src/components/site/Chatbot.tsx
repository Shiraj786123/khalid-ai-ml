import { useEffect, useRef, useState } from "react";
import { Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import robotIcon from "@/assets/robot-chat.png";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What services do you offer?",
  "I need a new website",
  "Help me rank on Google",
  "Pricing for AI automation?",
];

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const VISITOR_KEY = "zonzoc_visitor_id";
const CONV_KEY = "zonzoc_conversation_id";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! I'm Zonzo, your ZonzoTech assistant. Ask me about web design, SEO, AI automation, or share your project — I can help.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const visitorIdRef = useRef<string>("");
  const convIdRef = useRef<string | null>(null);

  useEffect(() => {
    let v = localStorage.getItem(VISITOR_KEY);
    if (!v) {
      v = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, v);
    }
    visitorIdRef.current = v;
    convIdRef.current = sessionStorage.getItem(CONV_KEY);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setInput("");
    setBusy(true);

    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ANON_KEY}`,
        },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
          conversationId: convIdRef.current,
          visitorId: visitorIdRef.current,
        }),
      });

      if (!resp.ok || !resp.body) {
        let errMsg = "Sorry — I had trouble responding. Please try again or use the contact form.";
        try {
          const err = await resp.json();
          if (err?.error) errMsg = err.error;
        } catch {}
        setMessages((p) => [...p, { role: "assistant", content: errMsg }]);
        setBusy(false);
        return;
      }

      const newConvId = resp.headers.get("X-Conversation-Id");
      if (newConvId && !convIdRef.current) {
        convIdRef.current = newConvId;
        sessionStorage.setItem(CONV_KEY, newConvId);
      }

      // Stream
      setMessages((p) => [...p, { role: "assistant", content: "" }]);
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      let done = false;
      while (!done) {
        const { done: d, value } = await reader.read();
        if (d) break;
        buf += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, nl);
          buf = buf.slice(nl + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") {
            done = true;
            break;
          }
          try {
            const parsed = JSON.parse(data);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              acc += delta;
              setMessages((p) => {
                const copy = [...p];
                copy[copy.length - 1] = { role: "assistant", content: acc };
                return copy;
              });
            }
          } catch {
            buf = line + "\n" + buf;
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
      setMessages((p) => [
        ...p,
        { role: "assistant", content: "Network hiccup. Please try again or email info@zonzoctech.com." },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className={cn(
          "fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full shadow-elegant transition-spring overflow-hidden",
          "gradient-primary text-primary-foreground hover:scale-110 animate-pulse-glow",
          open && "scale-95"
        )}
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <img
            src={robotIcon}
            alt="Chat with our AI"
            className="h-14 w-14 object-contain animate-float-slow"
          />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat with ZonzoTech"
          className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-5 z-50 w-auto sm:w-[380px] max-h-[75vh] flex flex-col rounded-2xl border border-border bg-card shadow-elegant overflow-hidden animate-in fade-in slide-in-from-bottom-5"
        >
          {/* Header */}
          <div className="gradient-primary text-primary-foreground px-4 py-3 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-white/15 overflow-hidden">
              <img src={robotIcon} alt="" className="h-9 w-9 object-contain" />
            </div>
            <div className="flex-1">
              <div className="font-bold leading-tight">ZonzoTech Assistant</div>
              <div className="text-[11px] text-primary-foreground/80 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Online · Replies instantly
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="opacity-80 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-secondary/30">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap",
                  m.role === "user"
                    ? "ml-auto gradient-primary text-primary-foreground rounded-br-md"
                    : "bg-card border border-border rounded-bl-md"
                )}
              >
                {m.content || (busy && i === messages.length - 1 ? <TypingDots /> : null)}
              </div>
            ))}
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 rounded-full border border-border bg-card hover:border-accent hover:text-accent transition-smooth"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-border flex gap-2 bg-card"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={busy}
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={busy || !input.trim()} aria-label="Send">
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <div className="px-4 pb-3 text-[10px] text-muted-foreground text-center">
            Powered by AI · Responses may need verification
          </div>
        </div>
      )}
    </>
  );
};

const TypingDots = () => (
  <span className="inline-flex gap-1">
    <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce" />
    <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:120ms]" />
    <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:240ms]" />
  </span>
);

export default Chatbot;
