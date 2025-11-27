import { useState, useEffect, useCallback } from "react";

function randomChars(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  for (let i = 0; i < length; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

export default function RandomString() {
  const [length, setLength] = useState(12);
  const [value, setValue] = useState(() => randomChars(12));
  const [auto, setAuto] = useState(false);

  const generate = useCallback(() => {
    setValue(randomChars(length));
  }, [length]);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(generate, 3000);
    return () => clearInterval(id);
  }, [auto, generate]);

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-3">Random String Generator</h2>

      <div className="flex items-center gap-3 mb-4">
        <label className="text-sm">Length:</label>
        <input type="number" min={4} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-20 border p-2 rounded" />
        <button onClick={generate} className="ml-2 bg-indigo-600 text-white px-3 py-2 rounded">Generate</button>

      <label className="ml-auto inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />
          Auto
        </label>
      </div>

      <div className="p-4 bg-gray-50 border rounded font-mono wrap-break-word">{value}</div>

      <div className="flex gap-2 mt-4">
        <button className="px-3 py-2 border rounded" onClick={() => navigator.clipboard.writeText(value)}>Copy</button>
        <button className="px-3 py-2 border rounded" onClick={() => setValue("")}>Clear</button>
      </div>
    </div>
  );
}
