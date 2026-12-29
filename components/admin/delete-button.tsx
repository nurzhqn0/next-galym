"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Dict } from "@/app/[lang]/dictionaries/en";
import { useAdminLists } from "@/lib/stores/admin-lists";
import { alertClass, errorText, send } from "./send";

/** Two steps: Delete, then Cancel or "Yes, delete". On success, back to the list. */
export function DeleteButton({ url, back, t, conflict }: { url: string; back: string; t: Dict["admin"]; conflict?: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "confirm" | "busy">("idle");
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setState("busy");
    setError(null);
    const res = await send("DELETE", url);
    if (res.ok) {
      useAdminLists.getState().clear();
      router.push(back);
      router.refresh();
      return;
    }
    setError(errorText(res.status, t.errors, conflict));
    setState("idle");
  }

  return (
    <div className="grid justify-items-start gap-3">
      <div className="flex flex-wrap gap-2">
        {state === "idle" ? (
          <button type="button" className="field label" onClick={() => setState("confirm")}>
            {t.delete}
          </button>
        ) : (
          <>
            {/* Cancel takes the place and the focus of Delete, so a double click or Enter cannot delete. */}
            <button type="button" className="field label" disabled={state === "busy"} onClick={() => setState("idle")} autoFocus>
              {t.cancel}
            </button>
            <button type="button" className="field field-solid label" disabled={state === "busy"} onClick={remove}>
              {state === "busy" ? t.deleting : t.confirmDelete}
            </button>
          </>
        )}
      </div>
      {error && (
        <p role="alert" className={alertClass}>
          {error}
        </p>
      )}
    </div>
  );
}
