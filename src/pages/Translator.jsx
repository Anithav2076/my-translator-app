import { useState } from "react";
import React from "react";

const LANGS = [
  { code: "ta", name: "Tamil" },
  { code: "hi", name: "Hindi" },
  { code: "ml", name: "Malayalam" },
  { code: "te", name: "Telugu" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" }
];

export default function Translator() {
  const [text, setText] = useState("");
  const [from, setFrom] = useState("en");
  const [to, setTo] = useState("ta");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleTranslate() {
    if (!text.trim()) return setError("Please type something to translate.");
    setError("");
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: text,
          source: from,
          target: to,
          format: "text"
        })
      });

      if (!res.ok) throw new Error("Translation API error");
      const data = await res.json();
      setResult(data.translatedText || "");
    } catch (err) {
      console.error(err);
      setError("Translation failed. Check network or try again later.");
    } finally {
      setLoading(false);
    }
  }

  function swap() {
    setFrom(to);
    setTo(from);
    setResult("");
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Text Translator</h2>

      <div className="grid md:grid-cols-2 gap-4 mb-3">
        <div>
          <label className="block text-sm font-medium">From</label>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="border p-2 w-full">
            <option value="en">English</option>
            <option value="auto">Auto</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">To</label>
          <select value={to} onChange={(e) => setTo(e.target.value)} className="border p-2 w-full">
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>
        </div>
      </div>

      <textarea
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-3 w-full mb-3"
        placeholder="Type something to translate..."
      />

      <div className="flex items-center gap-3 mb-3">
        <button onClick={handleTranslate} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60">
          {loading ? "Translating..." : "Translate"}
        </button>

        <button onClick={swap} className="px-3 py-2 border rounded">Swap</button>

        <button onClick={() => { setText(""); setResult(""); setError(""); }} className="px-3 py-2 border rounded">Clear</button>
      </div>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      <div>
        <label className="block text-sm font-medium">Result</label>
        <div className="mt-1 min-h-[80px] rounded-lg border p-3 bg-gray-50">
          {result ? <p className="whitespace-pre-wrap">{result}</p> : <p className="text-sm text-gray-400">Translation will appear here</p>}
        </div>
      </div>
    </div>
  );
}


