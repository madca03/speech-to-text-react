import React, { useEffect, useMemo, useRef, useState } from 'react'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import Greeting from './components/Greeting'

interface ChatMessage {
  id: string
  role: 'user'
  text: string
}

function useAutoScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const scrollToBottom = () => {
    const el = ref.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }
  return { ref, scrollToBottom }
}

const languages = [
  { code: 'en-US', label: 'English (US)' },
  { code: 'en-GB', label: 'English (UK)' },
  { code: 'es-ES', label: 'Spanish (ES)' },
  { code: 'fr-FR', label: 'French' },
  { code: 'de-DE', label: 'German' },
  { code: 'ja-JP', label: 'Japanese' },
  { code: 'fil-PH', label: 'Filipino' }
]

export default function App() {
  const [lang, setLang] = useState('en-US')
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
    isMicrophoneAvailable,
  } = useSpeechRecognition({
    clearTranscriptOnListen: true,
  })

  const { ref: chatRef, scrollToBottom } = useAutoScroll<HTMLDivElement>()

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  // When speech recognition stops (listening becomes false), if we have text in transcript, commit as a message
  const lastTranscriptRef = useRef('')
  useEffect(() => {
    if (!listening) {
      const text = transcript.trim()
      if (text && text !== lastTranscriptRef.current) {
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'user', text }])
        lastTranscriptRef.current = text
      }
    }
  }, [listening, transcript])

  const startListening = async () => {
    lastTranscriptRef.current = ''
    await SpeechRecognition.startListening({
      continuous: false,
      interimResults: true,
      language: lang,
    })
  }

  const stopListening = async () => {
    await SpeechRecognition.stopListening()
  }

  const clearChat = () => {
    setMessages([])
    resetTranscript()
    lastTranscriptRef.current = ''
  }

  const supportText = useMemo(() => {
    if (!browserSupportsSpeechRecognition) return 'Browser does not support Web Speech API.'
    if (!isMicrophoneAvailable) return 'Microphone is not available (permission denied?).'
    return 'Ready.'
  }, [browserSupportsSpeechRecognition, isMicrophoneAvailable])

  return (
    <div className="container">
      <h1>Speech Recognition → Chat</h1>
      <p className="small">Speak into your microphone; your words will be transcribed and added to the chat when you stop speaking.</p>

      {/* Sample child component with typed props */}
      <Greeting
        name="Visitor"
        age={2025 - 1990}
        highlight
        onGreet={(msg) => {
          // Example side-effect using the child component's callback
          console.log('Greeting from child:', msg)
        }}
      />

      <div className="card" style={{ marginTop: 12 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div className="row">
            <button className="btn" onClick={startListening} disabled={!browserSupportsSpeechRecognition || !isMicrophoneAvailable}>
              {listening ? 'Listening…' : 'Start'}
            </button>
            <button className="btn secondary" onClick={stopListening} disabled={!listening}>Stop</button>
            <button className="btn warn" onClick={clearChat}>Clear</button>
          </div>
          <div className="row">
            <span className="pill">{listening ? 'Listening' : 'Idle'}</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              {languages.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="divider" />

        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div className="chat" ref={chatRef}>
              {messages.length === 0 && (
                <div className="small" style={{ opacity: 0.7 }}>No messages yet. Press Start and speak.</div>
              )}
              {messages.map((m) => (
                <div key={m.id} className={`msg user`}>{m.text}</div>
              ))}
            </div>
          </div>

          <div style={{ width: 16 }} />

          <div style={{ flex: 1, minWidth: 260 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="status">{supportText}</div>
              <div className="pill">Lang: {lang}</div>
            </div>
            <div style={{ height: 8 }} />
            <div className="transcript">
              <div className="small" style={{ marginBottom: 6, color: '#93c5fd' }}>Live transcript (interim):</div>
              <div>{transcript || <span className="small" style={{ opacity: 0.7 }}>Waiting…</span>}</div>
            </div>
          </div>
        </div>
      </div>

      <p className="small" style={{ marginTop: 10 }}>
        Note: Speech recognition availability varies by browser (best in Chrome/Edge). The demo uses the Web Speech API through react-speech-recognition.
      </p>
    </div>
  )
}
