"use client";

import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

export function UserNav() {
  const authDisabled = process.env.NEXT_PUBLIC_DISABLE_AUTH === "1";
  if (authDisabled) {
    return (
      <div className="p-4 border-t border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full shadow-sm bg-gradient-to-br from-indigo-500 to-violet-500 text-white flex items-center justify-center text-sm font-bold">
            DU
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">Demo User</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 truncate">Local demo mode</p>
          </div>
        </div>
      </div>
    );
  }

  const { user } = useUser();
  const displayName =
    user?.fullName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress ||
    "My Account";

  return (
    <div className="p-4 border-t border-gray-100 dark:border-slate-800">
      <SignedOut>
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-sm font-semibold transition-colors shadow-md shadow-indigo-200/50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" x2="3" y1="12" y2="12" /></svg>
          Sign in
        </Link>
      </SignedOut>

      <SignedIn>
        <div className="flex items-center gap-3">
          <UserButton
            afterSignOutUrl="/"
            appearance={{
              elements: {
                avatarBox: "size-9 rounded-full shadow-sm",
                userButtonPopoverCard: "bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-xl rounded-2xl",
                userButtonPopoverActionButton: "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800",
                userButtonPopoverActionButtonText: "text-gray-700 dark:text-gray-300",
                userButtonPopoverFooter: "hidden",
              },
            }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{displayName}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 truncate">Manage profile</p>
          </div>
        </div>
      </SignedIn>
    </div>
  );
}
