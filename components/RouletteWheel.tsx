'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'

type RouletteWheelProps = {
  options: string[]
}

const RouletteWheel: React.FC<RouletteWheelProps> = ({ options }) => {
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)

  const spinWheel = () => {
    if (spinning) return
    setSpinning(true)

    // spin randomly between 3–6 turns plus offset
    const randomSpin = Math.floor(Math.random() * 360) + 1080
    const newRotation = rotation + randomSpin
    setRotation(newRotation)

    const segmentAngle = 360 / options.length
    const winningIndex =
      Math.floor((newRotation % 360) / segmentAngle) % options.length
    const winner = options[options.length - 1 - winningIndex]

    setTimeout(() => {
      setSelected(winner)
      setSpinning(false)
    }, 2000)
  }

  const radius = 150
  const center = radius
  const segmentAngle = 360 / options.length

  // helper: convert polar coords to cartesian
  const polarToCartesian = (angle: number) => {
    const rad = (angle - 90) * (Math.PI / 180)
    return {
      x: center + radius * Math.cos(rad),
      y: center + radius * Math.sin(rad),
    }
  }

  // build SVG paths for each segment
  const segments = options.map((option, i) => {
    const startAngle = i * segmentAngle
    const endAngle = startAngle + segmentAngle
    const largeArcFlag = segmentAngle > 180 ? 1 : 0

    const start = polarToCartesian(endAngle)
    const end = polarToCartesian(startAngle)

    const pathData = [
      `M ${center} ${center}`, // move to center
      `L ${start.x} ${start.y}`, // line to start
      `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`, // arc
      'Z', // close path
    ].join(' ')

    const fill =
      i === 0
        ? '#f43f5e'
        : i === 1
        ? '#3b82f6'
        : i === 2
        ? '#10b981'
        : '#a32de3'

    // position text halfway in the segment
    const textAngle = startAngle + segmentAngle / 2
    const textPos = {
      x: center + radius * 0.6 * Math.cos((textAngle - 90) * (Math.PI / 180)),
      y: center + radius * 0.6 * Math.sin((textAngle - 90) * (Math.PI / 180)),
    }

    return (
      <g key={i}>
        <path d={pathData} fill={fill} stroke='#fff' strokeWidth='2' />
        <text
          x={textPos.x}
          y={textPos.y}
          fill='white'
          fontSize='14'
          fontWeight='bold'
          textAnchor='middle'
          dominantBaseline='middle'
          transform={`rotate(${textAngle}, ${textPos.x}, ${textPos.y})`}
        >
          {option}
        </text>
      </g>
    )
  })

  return (
    <div className='flex flex-col items-center space-y-6'>
      <div className='relative'>
        <motion.svg
          width={radius * 2}
          height={radius * 2}
          viewBox={`0 0 ${radius * 2} ${radius * 2}`}
          animate={{ rotate: rotation }}
          transition={{ duration: 2, ease: 'easeOut' }}
          style={{ originX: '50%', originY: '50%' }}
        >
          {segments}
        </motion.svg>

        {/* Pointer */}
        <div className='absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-[20px] border-transparent border-b-black'></div>
      </div>

      <Button
        onClick={spinWheel}
        disabled={spinning}
        className='px-6 py-2 rounded-xl bg-purple text-white font-bold shadow-md hover:bg-fuchsia-800 disabled:opacity-50'
      >
        {spinning
          ? 'Spinning...'
          : selected === null
          ? 'Spin the Wheel!'
          : 'Spin Again'}
      </Button>

      {selected && !spinning && (
        <p className='text-lg font-semibold text-dark-grey'>
          🎉 You got: <span className='text-error'>{selected}</span>
        </p>
      )}
      <Button
        disabled={selected ? false : true}
        className='px-6 py-2 rounded-xl bg-green text-white font-bold shadow-md hover:bg-emerald-800 disabled:opacity-50'
      >
        Start Quiz
      </Button>
    </div>
  )
}

export default RouletteWheel
