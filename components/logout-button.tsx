"use client";

import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { useAdminLists } from "@/lib/stores/admin-lists";
import { useAdmins } from "@/lib/stores/admins";
import { useMyAnswers } from "@/lib/stores/my-answers";
import { alertClass } from "./admin/send";
import { LeaveMenu } from "./mobile-menu";

type Props = { lang: string; label: string; errorText: string; className?: string; errorClassName?: string };

export function LogoutButton({ lang, label, errorText, className = "", errorClassName = "" }: Props) {
  const router = useRouter();
  const leave = useContext(LeaveMenu);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`field label ${className}`}
        onClick={async () => {
          setFailed(false);
          const res = await fetch("/api/v1/auth/logout", { method: "POST" }).catch(() => null);
          // The session cookie is still there, so the user is still signed in: say so.
          if (!res?.ok) return setFailed(true);
          useMyAnswers.getState().clear();
          useAdmins.getState().clear();
          useAdminLists.getState().clear();
          leave(() => {
            router.push(`/${lang}`);
            router.refresh();
          });
        }}
      >
        {label}
      </button>
      {failed && (
        <p role="alert" className={`${alertClass} mt-2 ${errorClassName}`}>
          {errorText}
        </p>
      )}
    </>
  );
}
