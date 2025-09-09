'use client'
import LeaderboardCard from '@/components/LeaderboardCard'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

const filterBy = [
  {
    value: 'daily',
    id: 'Daily',
  },
  {
    value: 'weekly',
    id: 'Weekly',
  },
  {
    value: 'allTime',
    id: 'All Time',
  },
]

export const leaders = [
  {
    id: '1',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Jhony',
    bio: 'Challenger',
    point: 300,
  },
  {
    id: '2',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Smothy',
    bio: 'ASppppp',
    point: 200,
  },
  {
    id: '3',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 100,
  },
  {
    id: '4',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 90,
  },
  {
    id: '5',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 80,
  },
  {
    id: '6',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 70,
  },
  {
    id: '7',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 60,
  },
  {
    id: '8',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 50,
  },
  {
    id: '9',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 40,
  },
  {
    id: '10',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
    bio: 'Big Pea',
    point: 30,
  },
]

const Leaderboard = () => {
  const [acvtiveFilter, setActiveFilter] = useState<string>('daily')

  const handleClick = (menu: string) => {
    setActiveFilter(menu)
  }

  return (
    <div className='p-4 md:p-8'>
      <h2 className='font-bold text-sm md:text-lg'>Leaderboard</h2>
      <div className='flex gap-x-4 my-4'>
        {filterBy.map((e) => {
          const isActive = acvtiveFilter === e.value
          return (
            <Button
              key={e.value}
              variant={'secondary'}
              onClick={() => handleClick(e.value)}
              className={`${isActive && 'bg-blue text-white'} hover:text-black`}
            >
              {e.id}
            </Button>
          )
        })}
      </div>
      <div>
        {leaders.map((leader, idx) => {
          return <LeaderboardCard key={leader.id} {...leader} id={idx + 1} />
        })}
      </div>
    </div>
  )
}
export default Leaderboard
