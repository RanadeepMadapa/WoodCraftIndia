import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, HelpCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "ai",
      senderName: "Arjan (Master Woodcarver)",
      text: "Namaste, wood enthusiast! I am Arjan, traditional timber master at WoodCraft India. Ask me any carving, care, or Indian wood comparison query. How can I serve your estate today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQueries = [
    "Teak vs Sheesham: Which is better for sofas?",
    "How to prevent wood cracking in winter?",
    "What makes Chandan (Sandalwood) so premium?",
    "Custom furniture cost calculations?"
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      sender: "customer",
      senderName: "You",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!response.ok) throw new Error("API Route Failed");
      const data = await response.json();

      setMessages(prev => [...prev, {
        id: "ai-" + Date.now(),
        sender: "ai",
        senderName: "Arjan (Timber Master)",
        text: data.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (e) {
      console.error("AI chat error:", e);
      setMessages(prev => [...prev, {
        id: "err-" + Date.now(),
        sender: "ai",
        senderName: "Arjan (Timber Master)",
        text: "My apologies, wood enthusiast. My chisels are a bit jammed from the humidity! Let me share a core truth: Sagan (Teak) remains unrivaled for longevity, while Shisham (Rosewood) gives unmatched density for sofas. Please try asking again in a moment!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-chat-root" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Interactive Trigger Button */}
      {!isOpen && (
        <button
          id="btn-open-ai-chat"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-timber-mahogany hover:bg-timber-teak text-white px-5 py-4.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group relative overflow-hidden"
          title="Talk to Arjan - Timber AI Master Assistant"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-timber-brass/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <Sparkles className="w-5 h-5 text-timber-brass animate-pulse" />
          <span className="font-display font-medium tracking-wide text-sm">Ask Master Arjan AI</span>
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 absolute top-1 right-1" />
        </button>
      )}

      {/* Floating Chat Container */}
      {isOpen && (
        <div 
          id="ai-chat-window" 
          className="w-96 h-[540px] rounded-3xl overflow-hidden shadow-2xl flex flex-col glassmorphism border border-timber-teak/30 animate-in fade-in slide-in-from-bottom-6 duration-300"
        >
          {/* Header */}
          <div className="bg-timber-mahogany text-timber-cream px-5 py-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-timber-teak/30 border border-timber-brass flex items-center justify-center font-display font-bold text-lg text-timber-brass">
                  A
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-timber-mahogany rounded-full" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-sm tracking-wide text-timber-brass">Arjan Ji</h4>
                <p className="text-[10px] text-timber-cream/70 font-mono">Chief Wood Carver & AI Assistant</p>
              </div>
            </div>
            <button
              id="btn-close-ai-chat"
              onClick={() => setIsOpen(false)}
              className="text-timber-cream/70 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Informational Notice */}
          <div className="bg-timber-brass/10 border-b border-timber-brass/20 px-4 py-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-timber-teak" />
            <span className="text-[10px] text-timber-mahogany font-medium">Secured with Server-Side Gemini 3.5 Flash</span>
          </div>

          {/* Message History area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-timber-cream/20">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col max-w-[85%] ${
                  m.sender === "customer" ? "self-end items-end" : "self-start items-start"
                }`}
              >
                <div className="text-[9px] text-timber-dark/50 mb-0.5 font-mono">
                  {m.senderName} • {m.timestamp}
                </div>
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === "customer"
                      ? "bg-timber-mahogany text-white rounded-tr-none"
                      : "bg-white text-timber-dark border border-timber-teak/10 rounded-tl-none premium-card-shadow"
                  }`}
                >
                  {/* Clean linebreaks for markdown representation */}
                  {m.text.split("\n").map((line, i) => (
                    <p key={i} className={line.startsWith("###") || line.startsWith("**") ? "font-bold mb-1 mt-1 text-timber-mahogany" : "mb-1"}>
                      {line.replace(/###/g, "").replace(/\*\*/g, "")}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="self-start flex items-center gap-2 bg-white/70 p-3 rounded-2xl border border-timber-teak/10 premium-card-shadow">
                <span className="w-1.5 h-1.5 bg-timber-teak rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-timber-teak rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-timber-teak rounded-full animate-bounce" />
                <span className="text-[10px] text-timber-dark/50 font-mono ml-1">Arjan is reflecting...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sugguested prompt pill selectors */}
          <div className="px-4 py-2 border-t border-timber-teak/10 bg-white/50 flex flex-nowrap gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
            {suggestedQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="text-[10px] bg-timber-cream border border-timber-teak/20 hover:border-timber-brass hover:bg-timber-oak/10 text-timber-mahogany px-2.5 py-1 rounded-full transition-colors font-medium flex items-center gap-1 shrink-0"
              >
                <HelpCircle className="w-3 h-3 text-timber-teak" />
                {q}
              </button>
            ))}
          </div>

          {/* Form input field */}
          <form
            id="ai-chat-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="p-3 bg-white border-t border-timber-teak/10 flex gap-2 items-center"
          >
            <input
              id="ai-chat-text-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about Sagan vs Shisham wood care..."
              className="flex-1 bg-timber-cream/40 border border-timber-teak/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-timber-brass focus:ring-1 focus:ring-timber-brass"
            />
            <button
              id="btn-submit-ai-chat"
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="bg-timber-mahogany hover:bg-timber-teak disabled:opacity-40 text-white p-2 rounded-xl transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
