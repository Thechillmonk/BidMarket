'use client'

import Lottie from 'lottie-react'
import { useEffect, useState } from 'react'

interface LottieAnimationProps {
  src: string
  className?: string
  loop?: boolean
  autoplay?: boolean
  style?: React.CSSProperties
}

export function LottieAnimation({ 
  src, 
  className = '', 
  loop = true, 
  autoplay = true,
  style 
}: LottieAnimationProps) {
  const [animationData, setAnimationData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(src)
      .then(response => response.json())
      .then(data => {
        setAnimationData(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading animation:', error)
        setLoading(false)
      })
  }, [src])

  if (loading || !animationData) {
    return <div className={className} style={style} />
  }

  return (
    <Lottie
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      className={className}
      style={style}
    />
  )
}
