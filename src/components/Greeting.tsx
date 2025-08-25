import React from 'react'

export interface GreetingProps {
  name: string
  age?: number
  highlight?: boolean
  onGreet?: (message: string) => void
}

/**
 * A simple sample child component that demonstrates typed props in TypeScript.
 * - name: required string shown in the greeting
 * - age: optional number to show extra info
 * - highlight: optional flag to style the component
 * - onGreet: optional callback fired when the button is clicked
 */
const Greeting: React.FC<GreetingProps> = ({ name, age, highlight = false, onGreet }) => {
  const message = `Hello, ${name}${age ? ` (${age})` : ''}!`

  const handleClick = () => {
    if (onGreet) onGreet(message)
  }

  return (
    <div
      className="card"
      style={{
        marginTop: 12,
        borderLeft: highlight ? '4px solid #3b82f6' : '4px solid transparent',
        paddingLeft: 12,
      }}
    >
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontWeight: 600 }}>{message}</div>
          <div className="small" style={{ opacity: 0.8 }}>This is a sample child component with typed props.</div>
        </div>
        <button className="btn" onClick={handleClick}>Greet</button>
      </div>
    </div>
  )
}

export default Greeting
