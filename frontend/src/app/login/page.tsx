"use client";

import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/30">
      {/* Left decorative panel - hidden on mobile */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="relative z-10 max-w-md text-center">
          <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31" /><path d="M14 9.3V1.99" /><path d="M8.5 2h7" /><path d="M14 9.3a6.5 6.5 0 1 1-4 0" /><line x1="5.52" x2="18.48" y1="16" y2="16" /></svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Welcome to ReSearch AI</h2>
          <p className="text-indigo-100 leading-relaxed">Transform static research papers into interactive, validated, reproducible intelligence powered by multi-agent AI.</p>
        </div>
      </div>

      {/* Right form panel — Clerk SignIn */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md space-y-8">
          {/* Logo / Title */}
          <div className="text-center">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-8">
              <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 dark:shadow-indigo-900">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v7.31" /><path d="M14 9.3V1.99" /><path d="M8.5 2h7" /><path d="M14 9.3a6.5 6.5 0 1 1-4 0" /><line x1="5.52" x2="18.48" y1="16" y2="16" /></svg>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">ReSearch AI</span>
            </Link>
          </div>

          {/* Clerk Sign-In Component */}
          <div className="flex justify-center">
            <SignIn
              routing="hash"
              forceRedirectUrl="/dashboard"
              signUpUrl="/signup"
              appearance={{
                elements: {
                  rootBox: "w-full",
                  cardBox: "w-full shadow-xl shadow-gray-100/50 dark:shadow-slate-900/50 border border-gray-100 dark:border-slate-800 rounded-2xl",
                  card: "bg-white dark:bg-slate-900 rounded-2xl",
                  headerTitle: "text-gray-900 dark:text-white",
                  headerSubtitle: "text-gray-500 dark:text-gray-400",
                  socialButtonsBlockButton: "bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300",
                  formFieldLabel: "text-gray-700 dark:text-gray-300",
                  formFieldInput: "bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-gray-100 rounded-xl",
                  formButtonPrimary: "bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 rounded-xl shadow-md shadow-indigo-200/50",
                  footerActionLink: "text-indigo-600 dark:text-indigo-400 hover:text-indigo-700",
                  formFieldInputShowPasswordButton: "text-gray-400 dark:text-gray-500",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
