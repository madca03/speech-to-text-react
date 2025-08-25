// Polyfill for Web Speech Recognition API across browsers (including MS Edge variants)
// This maps window.SpeechRecognition to any available vendor-prefixed implementation.

(() => {
  if (typeof window === 'undefined') return

  const w = window as unknown as {
    SpeechRecognition?: any
    webkitSpeechRecognition?: any
    msSpeechRecognition?: any
  }

  if (!w.SpeechRecognition) {
    const impl = w.webkitSpeechRecognition || w.msSpeechRecognition
    if (impl) {
      w.SpeechRecognition = impl
    }
  }
})()
