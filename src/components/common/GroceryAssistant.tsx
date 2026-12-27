"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, LoaderCircle } from "lucide-react";
import api from "@/lib/api";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function GroceryAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! Welcome to GreenBasket. 🥬 I'm your AI grocery assistant. I can recommend products, suggest meals, create weekly shopping lists and help you find alternatives. What can I help you with today?",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const sendMessage = async (text?: string) => {
    const question = (text || input).trim();

    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/assistant/chat", {
        message: question,
      });

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: response.data.reply || "I couldn't generate a response.",
        },
      ]);
    } catch (error: unknown) {
      let errorMessage =
        "Sorry, the assistant is temporarily unavailable. Please try again.";

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error
      ) {
        const response = (error as {
          response?: { data?: { message?: string } };
        }).response;

        errorMessage = response?.data?.message || errorMessage;
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: errorMessage },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI grocery assistant"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-green-600 px-5 py-4 text-white shadow-xl transition hover:bg-green-700 hover:scale-105"
        >
          <MessageCircle size={23} />
          <span className="font-semibold">Ask GreenBasket AI</span>
        </button>
      )}

      {open && (
        <section className="fixed bottom-5 right-5 z-50 flex h-[min(600px,85vh)] w-[min(390px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-2xl">
          <header className="flex items-center justify-between bg-green-700 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/20 p-2">
                <Bot size={24} />
              </div>
              <div>
                <h2 className="font-bold">GreenBasket AI</h2>
                <p className="text-xs text-green-100">
                  Your smart grocery assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-2 hover:bg-white/20"
            >
              <X size={21} />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-2 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`rounded-full p-2 ${
                    message.role === "user"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {message.role === "user" ? (
                    <User size={17} />
                  ) : (
                    <Bot size={17} />
                  )}
                </div>

                <div
                  className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-tr-none bg-green-600 text-white"
                      : "rounded-tl-none border border-gray-100 bg-white text-gray-700 shadow-sm"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <LoaderCircle size={18} className="animate-spin text-green-600" />
                GreenBasket AI is thinking...
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t bg-white px-4 py-3">
              {[
                "Suggest healthy groceries",
                "Make a weekly shopping list",
                "What can I cook today?",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-full border border-green-200 px-3 py-2 text-xs text-green-700 transition hover:bg-green-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t bg-white p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about groceries..."
              maxLength={1000}
              disabled={loading}
              className="min-w-0 flex-1 rounded-full border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none focus:border-green-500"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="rounded-full bg-green-600 p-3 text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={19} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
