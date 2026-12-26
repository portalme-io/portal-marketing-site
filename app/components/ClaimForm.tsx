"use client";

import { useState } from "react";
import { SIGN_UP_URL } from "../lib/site";
import { PILL_BASE } from "./CtaLink";

/** Hero sign-up field. Frontend only: carries the workspace name to sign-up. */
export function ClaimForm() {
  const [name, setName] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    const url = trimmed
      ? `${SIGN_UP_URL}?workspace=${encodeURIComponent(trimmed)}`
      : SIGN_UP_URL;
    window.location.assign(url);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="shadow-soft mx-auto flex w-full max-w-lg flex-col gap-2 rounded-[1.75rem] border border-line bg-white p-2 sm:flex-row sm:items-center sm:rounded-full"
    >
      <label htmlFor="workspace" className="sr-only">
        Workspace name
      </label>
      <input
        id="workspace"
        name="workspace"
        type="text"
        autoComplete="organization"
        placeholder="Your workspace name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="min-h-12 min-w-0 flex-1 rounded-full bg-transparent px-5 text-base text-ink placeholder:text-muted focus:outline-none"
      />
      <button
        type="submit"
        className={`${PILL_BASE} bg-ink text-white hover:bg-[#2a2a33]`}
      >
        Create your PortalMe
      </button>
    </form>
  );
}
