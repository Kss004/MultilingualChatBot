"use client";
import React, { useRef, useState } from "react";

const LANGUAGES = [
  { code: "en-US", label: "English (US)" },
  { code: "hi-IN", label: "Hindi" },
  { code: "bn-IN", label: "Bengali" },
  { code: "ta-IN", label: "Tamil" },
  { code: "te-IN", label: "Telugu" },
  { code: "mr-IN", label: "Marathi" },
  { code: "gu-IN", label: "Gujarati" },
  { code: "kn-IN", label: "Kannada" },
  { code: "ml-IN", label: "Malayalam" },
  { code: "pa-IN", label: "Punjabi" },
];

type ChatMessage = {
  from: "user" | "bot";
  text: string;
  audioUrl?: string;
};

export default function Home() {
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [lang, setLang] = useState("en-US");
  const [loading, setLoading] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new message
  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files[0]) {
      setAudioFile(e.target.files[0]);
    }
  };

  const handleSendAudio = async () => {
    if (!audioFile) return;
    setLoading(true);
    setError(null);
    // 1. Speech-to-Text
    const formData = new FormData();
    formData.append("audio", audioFile);
    formData.append("language_code", lang);
    let transcript = "";
    try {
      const sttRes = await fetch("http://localhost:8000/speech-to-text", {
        method: "POST",
        body: formData,
      });
      if (!sttRes.ok) {
        const err = await sttRes.json().catch(() => ({}));
        setError(err.detail || "Speech recognition failed");
        setLoading(false);
        return;
      }
      const sttData = await sttRes.json();
      transcript = sttData.transcript;
      setChat((c) => [...c, { from: "user", text: transcript }]);
    } catch (e) {
      setError("Speech recognition failed");
      setLoading(false);
      return;
    }
    // 2. Chat
    let chatResponse = "";
    try {
      const chatForm = new FormData();
      chatForm.append("text", transcript);
      const chatRes = await fetch("http://localhost:8000/chat", {
        method: "POST",
        body: chatForm,
      });
      if (!chatRes.ok) {
        const err = await chatRes.json().catch(() => ({}));
        setError(err.detail || "Chat failed");
        setLoading(false);
        return;
      }
      const chatData = await chatRes.json();
      chatResponse = chatData.response;
      setChat((c) => [...c, { from: "bot", text: chatResponse }]);
    } catch (e) {
      setError("Chat failed");
      setLoading(false);
      return;
    }
    // 3. Text-to-Speech
    try {
      const ttsForm = new FormData();
      ttsForm.append("text", chatResponse);
      ttsForm.append("language_code", lang);
      const ttsRes = await fetch("http://localhost:8000/text-to-speech", {
        method: "POST",
        body: ttsForm,
      });
      if (!ttsRes.ok) {
        setError("Text-to-speech failed");
        setLoading(false);
        return;
      }
      const ttsBlob = await ttsRes.blob();
      const audioUrl = URL.createObjectURL(ttsBlob);
      setChat((c) =>
        c.map((msg, i) =>
          i === c.length - 1 && msg.from === "bot"
            ? { ...msg, audioUrl }
            : msg
        )
      );
    } catch (e) {
      setError("Text-to-speech failed");
    }
    setLoading(false);
    setAudioFile(null);
  };

  return (
    <main className="min-h-screen bg-dracula flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-dracula-box rounded-xl shadow-md p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-4 text-center text-dracula-purple">Multilingual Audio Chatbot</h1>
        <div className="flex items-center mb-4 gap-2">
          <label htmlFor="lang" className="text-sm font-medium text-dracula-cyan">Language:</label>
          <select
            id="lang"
            className="border rounded px-2 py-1 text-sm text-dracula-foreground bg-dracula-box border-dracula-purple"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code} className="text-dracula-foreground bg-dracula-box">{l.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col items-center mb-4">
          <input
            type="file"
            accept="audio/*,.wav,.mp3,.ogg,.opus,.flac,.webm,.amr"
            onChange={handleFileChange}
            className="mb-2 text-dracula-yellow"
            disabled={loading}
          />
          <button
            className="bg-dracula-purple text-dracula-foreground px-4 py-2 rounded hover:bg-dracula-cyan mb-2"
            onClick={handleSendAudio}
            disabled={loading || !audioFile}
          >
            {loading ? "Processing..." : "Send Audio"}
          </button>
        </div>
        {error && <div className="text-dracula-pink mb-2">{error}</div>}
        <div className="flex-1 overflow-y-auto mb-4 h-80 border rounded bg-[#343746] p-2">
          {chat.length === 0 && (
            <div className="text-dracula-orange text-center mt-16">Upload an audio file to start the conversation...</div>
          )}
          {chat.map((msg, i) => (
            <div
              key={i}
              className={`mb-2 flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-3 py-2 rounded-lg max-w-xs text-sm ${
                  msg.from === "user"
                    ? "bg-dracula-cyan text-dracula-foreground"
                    : "bg-dracula-green text-dracula-foreground"
                }`}
              >
                {msg.text}
                {msg.audioUrl && (
                  <audio controls src={msg.audioUrl} className="w-full mt-2" />
                )}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </div>
      <footer className="mt-4 text-xs text-dracula-yellow">Powered by FastAPI, Google Cloud Speech, OpenAI, and Google Cloud TTS</footer>
    </main>
  );
}
