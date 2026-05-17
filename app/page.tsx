"use client";

import { useState } from "react";
import design from "@/data/design.json";

export default function Home() {
  const [layout, setLayout] = useState(design);
  const [message, setMessage] = useState("");

  async function handleSend() {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        layout,
      }),
    });

    const data = await res.json();

    setLayout(data);
    setMessage("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">
        AI Layout Agent
      </h1>

      <textarea
       className="border rounded-lg p-3 w-full max-w-xl bg-white"
        rows={5}
        placeholder="Type instruction..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />

      <button
        onClick={handleSend}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 mt-4 rounded-lg"
      >
        Send
      </button>

      <div className="mt-6">
        <h2 className="text-xl font-bold mb-2">
          Updated JSON
        </h2>

        <pre className="bg-gray-100 p-4 overflow-auto text-sm h-[500px]">
          {JSON.stringify(layout, null, 2)}
        </pre>
      </div>
    </div>
  );
}