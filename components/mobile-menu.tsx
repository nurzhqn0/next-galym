"use client";

import { createContext, useEffect, useRef, useState } from "react";

/** Runs an action that leaves the page. Inside the menu, the menu closes first. */
export const LeaveMenu = createContext((go: () => void) => go());

const square = "field h-11 w-12 justify-center px-0";

/** The burger and its full-page menu. Escape, the close button, any link and browser Back close it. */
export function MobileMenu({ label, closeLabel, brand, children }: { label: string; closeLabel: string; brand: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  // True while the history entry pushed on opening is still there to pop.
  const pushed = useRef(false);
  const next = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onPop = () => {
      pushed.current = false;
      dialog.current?.close();
      // Deferred past the router's popstate listener: its traversal would discard a navigation started before it.
      if (next.current) setTimeout(next.current);
      next.current = null;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function show() {
    // One history entry per opening, so that Back closes the menu and stays on the page.
    history.pushState(history.state, "");
    pushed.current = true;
    dialog.current?.showModal();
    setOpen(true);
  }

  function onClose() {
    setOpen(false);
    burger.current?.focus({ preventScroll: true });
    if (!pushed.current) return;
    pushed.current = false;
    history.back();
  }

  // Leaving waits for the menu's history entry to be popped, so no stray entry stays behind.
  function leave(go: () => void) {
    if (!dialog.current?.open) return go();
    next.current = go;
    dialog.current.close();
  }

  return (
    <LeaveMenu.Provider value={leave}>
      <button ref={burger} type="button" aria-label={label} aria-haspopup="dialog" aria-expanded={open} onClick={show} className={`${square} xl:hidden`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        onClose={onClose}
        onClickCapture={(e) => {
          const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
          // A modified click opens a new tab and leaves the menu alone. The replayed click finds the menu closed.
          if (!a || !dialog.current?.open || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          leave(() => a.click());
        }}
        className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-stock p-0 text-ink-deep"
      >
        <div className="flex min-h-full flex-col gap-3 p-4 md:px-8">
          {/* Reversed, so the close button comes first and takes the focus on opening. */}
          <div className="flex flex-row-reverse items-center justify-between gap-4">
            <button type="button" aria-label={closeLabel} onClick={() => dialog.current?.close()} className={square}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            {brand}
          </div>
          {children}
        </div>
      </dialog>
    </LeaveMenu.Provider>
  );
}
