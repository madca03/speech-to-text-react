export {}

declare global {
  interface Window {
    webkitSpeechRecognition?: any
    msSpeechRecognition?: any
  }
}
