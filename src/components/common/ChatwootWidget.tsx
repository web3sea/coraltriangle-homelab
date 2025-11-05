"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    chatwootSDK?: {
      run: (config: { websiteToken: string; baseUrl: string }) => void
    }
  }
}

export default function ChatwootWidget() {
  useEffect(() => {
    const BASE_URL = "https://chat.coraltriangle.dev"
    const websiteToken = "m4WXvGXv8RNViME3UdY9pF4n"

    // Check if script is already loaded
    if (document.querySelector(`script[src="${BASE_URL}/packs/js/sdk.js"]`)) {
      return
    }

    // Create and inject script
    const script = document.createElement("script")
    script.src = `${BASE_URL}/packs/js/sdk.js`
    script.async = true

    script.onload = () => {
      // Initialize Chatwoot SDK
      if (window.chatwootSDK) {
        window.chatwootSDK.run({
          websiteToken: websiteToken,
          baseUrl: BASE_URL,
        })
      }
    }

    // Insert script before the first script tag or at the end of head
    const firstScript = document.getElementsByTagName("script")[0]
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript)
    } else {
      document.head.appendChild(script)
    }

    // Cleanup function
    return () => {
      const scriptTag = document.querySelector(`script[src="${BASE_URL}/packs/js/sdk.js"]`)
      if (scriptTag) {
        scriptTag.remove()
      }
    }
  }, [])

  return null
}

