import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

type Message = {
  id: number;
  role: "user" | "bot";
  text: string;
};

// Rule-based responses for the academy chatbot.
// Each rule has trigger keywords and a response. First matching rule wins.
const knowledgeBase: { keywords: string[]; response: string }[] = [
  {
    keywords: ["program", "programs", "what do you offer", "courses", "training"],
    response:
      "We offer 5 specialized programs:\n\n• Gymnastics\n• Parkour\n• Calisthenics\n• Kickboxing\n• Functional Fitness\n\nEach program is led by certified coaches. Want to book a trial?",
  },
  {
    keywords: ["price", "pricing", "fee", "fees", "cost", "how much", "charges"],
    response:
      "Our pricing depends on the program and batch you choose. The best way to get accurate pricing is to book a free trial — I can help with that! Want me to share contact details?",
  },
  {
    keywords: ["trial", "demo", "free class", "book"],
    response:
      "Awesome! You can book a trial session by clicking the BOOK TRIAL button at the top right of this page. Or scroll down to the FIND US section and call us directly.",
  },
  {
    keywords: ["location", "where", "address", "find", "place"],
    response:
      "We're located at:\n\nAbhinav Parkour Academy\n100 Feet Rd, Chanda Naik Nagar,\nMadhapur, Hyderabad, Telangana 500081\n\nScroll down to the FIND US section for the map!",
  },
  {
    keywords: ["timing", "timings", "hours", "schedule", "open", "when"],
    response:
      "We're open 7 days a week with multiple batches throughout the day to fit your schedule. Specific batch timings depend on the program — ask about a particular program for details!",
  },
  {
    keywords: ["age", "kids", "children", "child", "old"],
    response:
      "We train athletes of all ages! We have dedicated children's programs (ages 5+) as well as teen and adult batches. Movement and parkour can be safely learned at any age with proper coaching.",
  },
  {
    keywords: ["coach", "trainer", "trainers", "instructor", "abhinav"],
    response:
      "Our academy is led by Abhinav, an elite parkour athlete and movement coach with 8+ years of experience. Our team has trained 500+ athletes including celebrities like Rashmika Mandanna, Samantha, Akhil Akkineni, and Vishwak Sen!",
  },
  {
    keywords: ["celebrity", "celebrities", "famous", "star"],
    response:
      "Yes! We've trained Rashmika Mandanna, Samantha Ruth Prabhu, Akhil Akkineni, Vishwak Sen, Sai Sushanth, Tharun Bhascker and many more. Scroll up to see the Celebrities Trained Here section!",
  },
  {
    keywords: ["franchise", "open a", "partnership", "business"],
    response:
      "Interested in opening an Abhinav Parkour franchise? Scroll down to our Franchise section to learn more about partnership opportunities!",
  },
  {
    keywords: ["contact", "phone", "call", "email", "whatsapp", "number"],
    response:
      "You can reach us through the contact section at the bottom of the page, or click BOOK TRIAL to get in touch directly. We respond within a few hours!",
  },
  {
    keywords: ["safe", "safety", "injury", "dangerous"],
    response:
      "Safety is our top priority! All our facilities have professional-grade mats, foam pits, and equipment. Our certified coaches use a structured progression system so you build skills safely from day one.",
  },
  {
    keywords: ["hello", "hi", "hey", "namaste", "good morning", "good evening"],
    response:
      "Hey there! 👋 Welcome to Abhinav Parkour Academy. I'm here to help — ask me about our programs, pricing, location, or how to book a trial!",
  },
  {
    keywords: ["thanks", "thank you", "thx", "ty"],
    response: "You're welcome! Anything else you'd like to know about the academy?",
  },
  {
    keywords: ["bye", "goodbye", "see you"],
    response: "Take care! See you at the academy soon. 💪",
  },
];

const quickReplies = [
  "View Programs",
  "Pricing Info",
  "Book a Trial",
  "Where are you located?",
];

function findResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const rule of knowledgeBase) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.response;
    }
  }
  return "Great question! For specific details, I'd recommend clicking BOOK TRIAL at the top — our team will get back to you fast. You can also ask me about programs, pricing, location, or trainers!";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "bot",
      text: "Hi! 👋 I'm Abhi, your guide to Abhinav Parkour Academy. Ask me anything about our programs, pricing, or how to start training!",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now(), role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate bot thinking + reply
    setTimeout(() => {
      const botMsg: Message = {
        id: Date.now() + 1,
        role: "bot",
        text: findResponse(text),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700 + Math.random() * 500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[100] h-14 w-14 rounded-full bg-gradient-to-br from-brand-peach to-red-500 shadow-2xl shadow-red-500/40 flex items-center justify-center text-white hover:scale-110 transition-transform"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageCircle className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-black animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-[100] w-[calc(100vw-3rem)] sm:w-[400px] h-[70vh] sm:h-[560px] bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border-b border-white/10 p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-peach to-red-500 flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-sm">Abhi - Academy Assistant</div>
                <div className="flex items-center gap-1.5 text-xs text-green-400">
                  <span className="h-2 w-2 bg-green-400 rounded-full animate-pulse" />
                  Online now
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-brand-peach to-red-500 text-white rounded-br-sm"
                        : "bg-zinc-800 text-white/90 rounded-bl-sm border border-white/5"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-zinc-800 border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                    <span className="h-2 w-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Replies (only shown initially) */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/10 p-3 flex gap-2 bg-zinc-900"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-zinc-800 border border-white/10 rounded-full px-4 py-2 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-brand-peach/50"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-peach to-red-500 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
