"use client";

import { useState } from "react";

type Tone = "Friendly" | "Professional" | "Luxury" | "Direct";

export default function Home() {
  const [leadName, setLeadName] = useState("");
  const [yourName, setYourName] = useState("");
  const [clientType, setClientType] = useState("");
  const [leadRequest, setLeadRequest] = useState("");
  const [tone, setTone] = useState<Tone>("Friendly");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateMessage = async () => {
    const name = leadName.trim();
    const firstName = name.split(/\s+/)[0];
    const senderName = yourName.trim();
    const business = clientType.trim();
    const request = leadRequest.trim();

    if (!name || !business || !request) {
      setMessage("Please fill in all fields to generate a follow-up message.");
      return;
    }

    setIsGenerating(true);
    setCopied(false);
    await new Promise((resolve) => setTimeout(resolve, 600));

    let generated = "";
    const signature = senderName ? `Best regards,\n${senderName}` : "Best regards,";

    if (tone === "Friendly") {
      generated = `Hi ${firstName},\n\nReally nice connecting with you. Thanks again for asking about ${request} for your ${business}.\n\nIf it helps, I can send over a simple recommendation with next steps so you can decide what feels right.\n\n${signature}`;
    } else if (tone === "Professional") {
      generated = `Hello ${firstName},\n\nThank you for your time today. I understand you are exploring ${request} for your ${business}.\n\nI would be glad to share a tailored recommendation, including scope, timelines, and clear next steps.\n\n${signature}`;
    } else if (tone === "Luxury") {
      generated = `Dear ${firstName},\n\nThank you for your thoughtful inquiry regarding ${request}. We love supporting ${business} clients who value detail, quality, and a seamless experience.\n\nWhen convenient, I would be delighted to prepare a tailored recommendation designed around your priorities.\n\n${signature}`;
    } else {
      generated = `Hi ${firstName},\n\nQuick follow-up on ${request} for your ${business}.\n\nI can send a clear plan and next steps today if you want to move forward.\n\n${signature}`;
    }

    setMessage(generated);
    setIsGenerating(false);
  };

  const copyMessage = async () => {
    if (!message) return;
    await navigator.clipboard.writeText(message);
    setCopied(true);
  };

  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-10 text-zinc-900">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            Lead Follow-Up Assistant
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Enter lead details and generate a polished follow-up message.
          </p>
        </div>

        <div className="grid gap-5">
          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="leadName">
              Lead name
            </label>
            <input
              id="leadName"
              type="text"
              value={leadName}
              onChange={(event) => setLeadName(event.target.value)}
              placeholder="e.g., Sarah Khan"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="yourName">
              Your Name
            </label>
            <input
              id="yourName"
              type="text"
              value={yourName}
              onChange={(event) => setYourName(event.target.value)}
              placeholder="e.g., Aisha"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="clientType">
              Business or client type
            </label>
            <input
              id="clientType"
              type="text"
              value={clientType}
              onChange={(event) => setClientType(event.target.value)}
              placeholder="e.g., Dental clinic"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="leadRequest">
              What the lead asked about
            </label>
            <textarea
              id="leadRequest"
              value={leadRequest}
              onChange={(event) => setLeadRequest(event.target.value)}
              placeholder="e.g., social media management packages"
              rows={4}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium" htmlFor="tone">
              Tone
            </label>
            <select
              id="tone"
              value={tone}
              onChange={(event) => setTone(event.target.value as Tone)}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
            >
              <option value="Friendly">Friendly</option>
              <option value="Professional">Professional</option>
              <option value="Luxury">Luxury</option>
              <option value="Direct">Direct</option>
            </select>
          </div>

          <button
            type="button"
            onClick={generateMessage}
            disabled={isGenerating}
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-500"
          >
            {isGenerating ? "Generating..." : "Generate Message"}
          </button>
        </div>

        {message && (
          <section className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-700">
                Generated Message
              </h2>
              <button
                type="button"
                onClick={copyMessage}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100"
              >
                {copied ? "Copied!" : "Copy Message"}
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm leading-6 text-zinc-800">
              {message}
            </pre>
          </section>
        )}
      </div>
    </main>
  );
}
