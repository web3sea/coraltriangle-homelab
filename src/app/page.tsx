"use client"

import { useState, useEffect } from "react"
import { Moon, Sun } from "lucide-react"
import { services } from "@/fake-data"
import Script from "next/script"


export default function Home() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedDarkMode = localStorage.getItem("darkMode")
    if (savedDarkMode !== null) {
      setIsDark(JSON.parse(savedDarkMode))
    } else {
      setIsDark(window.matchMedia("(prefers-color-scheme: dark)").matches)
    }
  }, [])



  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
    localStorage.setItem("darkMode", JSON.stringify(isDark))
  }, [isDark, mounted])

  const toggleDarkMode = () => setIsDark(!isDark)


  useEffect(() => {
    const BASE_URL = "https://chat.coraltriangle.dev";
    // Check if script is already present
    if (document.getElementById("chatwoot-script")) return;

    const script = document.createElement("script");
    script.id = "chatwoot-script";
    script.src = `${BASE_URL}/packs/js/sdk.js`;
    script.async = true;
    script.onload = function () {
      // Properly type window to avoid TypeScript error
      interface ChatwootWindow extends Window {
        chatwootSDK?: {
          run?: (config: { websiteToken: string; baseUrl: string }) => void
        }
      }
      const chatwootWindow = window as ChatwootWindow
      chatwootWindow.chatwootSDK?.run?.({
        websiteToken: "m4WXvGXv8RNViME3UdY9pF4n",
        baseUrl: BASE_URL,
      })
    document.body.appendChild(script);

    // Cleanup if component unmounts
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }}, []);


  if (!mounted) return null


  return (
    <main className="min-h-screen bg-background transition-colors duration-300">
      {/* Chatwoot script is injected dynamically above */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors duration-300"
          aria-label="Toggle dark mode"
        >
          {isDark ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-16 text-center">
          <div className="mb-8">
            <div className="flex mb-4 items-center justify-center">
              <img src="/og-image.png" alt="Coral Triangle" className="w-16 h-16 object-contain shadow-lg border border-slate-100 dark:border-slate-700 rounded-lg" />
            </div>
            <h1 className="text-7xl font-heading font-black text-foreground tracking-tight mb-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
              Coral Triangle Home Lab
            </h1>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold text-blue-600 dark:text-blue-400 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                Internal Services Portal
              </p>
              <p className="text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                Quick access to your open-source stack
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 justify-center">
          {services.map((service) => (
            <a
              key={service.title}
              href={service.link}
              target={service.link !== "#" ? "_blank" : undefined}
              rel={service.link !== "#" ? "noopener noreferrer" : undefined}
              className={`group relative ${
                service.status === "coming_soon" ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
              }`}
            >
              <div
                className={`w-28 h-28 rounded-xl flex flex-col items-center justify-center gap-2 shadow-md transition-all duration-300 ${
                  service.status !== "coming_soon"
                    ? "hover:shadow-xl hover:scale-105 cursor-pointer bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
                    : "bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
                }`}
              >
                <img
                  src={service.logo || "/placeholder.svg"}
                  alt={service.title}
                  className="w-8 h-8 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />

                <span className="text-xs font-semibold text-foreground text-center px-2 leading-tight">
                  {service.title}
                </span>
              </div>

              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-slate-900 dark:bg-slate-700 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 shadow-lg">
                {service.description}
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
