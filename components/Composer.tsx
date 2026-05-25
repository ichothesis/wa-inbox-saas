"use client";

import { useState } from "react";
import { AttachIcon, SendIcon } from "./Icons";

export function Composer({ contactName }: { contactName: string }) {
  const [draft, setDraft] = useState("");
  const disabled = draft.trim().length === 0;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;
    // Mock-only: real send will call the WhatsApp Cloud API later.
    console.info("[mock send]", { to: contactName, body: draft });
    setDraft("");
  }

  return (
    <form
      onSubmit={submit}
      className="flex items-end gap-2 border-t border-slate-200 bg-white px-4 py-3"
    >
      <button
        type="button"
        title="Attach file"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700"
      >
        <AttachIcon className="h-5 w-5" />
      </button>
      <div className="flex max-h-40 flex-1 items-end rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-slate-300 focus-within:bg-white">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit(e as unknown as React.FormEvent);
            }
          }}
          placeholder={`Message ${contactName}…`}
          rows={1}
          className="max-h-32 min-h-6 w-full resize-none bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={disabled}
        title="Send (Enter)"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition ${
          disabled
            ? "cursor-not-allowed bg-slate-300"
            : "bg-emerald-500 hover:bg-emerald-600"
        }`}
      >
        <SendIcon className="h-5 w-5" />
      </button>
    </form>
  );
}
