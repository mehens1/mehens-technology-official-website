import React, { useEffect, useState } from 'react'
import './Loader.css'

export default function Loader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 18
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loader">
      <div className="loader-bg-grid" />
      <div className="loader-content">
        <div className="loader-logo">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path d="M8 52 L20 12 L32 40 L44 12 L56 52" stroke="#29c4f8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="52" cy="32" r="8" stroke="#ffb007" strokeWidth="3" fill="none"/>
            <circle cx="52" cy="32" r="3" fill="#ffb007"/>
          </svg>
        </div>
        <div className="loader-name">
          <span className="loader-m">M</span>
          <span className="loader-rest">ehens</span>
        </div>
        <div className="loader-tech">Technology Limited</div>
        <div className="loader-bar-wrap">
          <div className="loader-bar" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <div className="loader-percent">{Math.min(Math.floor(progress), 100)}%</div>
      </div>
    </div>
  )
}
