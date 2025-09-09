'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

const players = [
  {
    id: '1',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Jhony',
  },
  {
    id: '2',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Smothy',
  },
  {
    id: '3',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '4',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '5',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '6',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '7',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '8',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '9',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
  {
    id: '10',
    image:
      'https://res.cloudinary.com/dhbg53ncx/image/upload/v1724048239/y2v5dowacq3zuvraaeem.png',
    name: 'Peacock',
  },
]
const Play = () => {
  return (
    <div className='p-4 md:p-8 flex flex-col items-center'>
      <h2 className='font-bold text-md md:text-lg'>Lobby:</h2>
      <h2 className='font-bold text-md md:text-lg mb-4 md:mb-10'>{`History`}</h2>
      <div className='flex flex-wrap md:grid md:grid-cols-5 justify-between md:gap-x-8'>
        {players.map((player) => {
          return (
            <div key={player.id} className='flex flex-col items-center'>
              <Image
                src={player.image}
                alt={player.name}
                width={80}
                height={80}
                priority
                className='bg-blue/30 rounded-md p-1'
              />
              <div>
                <p className='text-sm md:text-lg'>{player.name}</p>
              </div>
            </div>
          )
        })}
      </div>
      <div className='w-full md:w-md mt-4 md:mt-8'>
        <div className='flex justify-around'>
          <div className='font-medium text-md md:text-2xl bg-blue/50 text-white text-center w-1/2 py-2 md:py-4 rounded-tl-md'>
            Category
          </div>
          <div className='font-bold text-md md:text-2xl bg-blue/10 text-center w-1/2 py-2 md:py-4 rounded-tr-md'>{`History`}</div>
        </div>
        <div className='flex justify-around'>
          <div className='font-medium text-md md:text-2xl bg-blue/50 text-white text-center w-1/2 py-2 md:py-4'>
            Questions
          </div>
          <div className='font-bold text-md md:text-2xl bg-blue/10 text-center w-1/2 py-2 md:py-4'>{`10`}</div>
        </div>
        <div className='flex justify-around'>
          <div className='font-medium text-md md:text-2xl bg-blue/50 text-white text-center w-1/2 py-2 md:py-4 rounded-bl-md'>
            Time per question
          </div>
          <div className='font-bold text-md md:text-2xl bg-blue/10 text-center w-1/2 py-2 md:py-4 rounded-br-md'>{`10s`}</div>
        </div>
      </div>
      <div className='w-full md:w-md flex justify-center gap-x-8 mt-4 md:mt-14'>
        <Button className='bg-green hover:bg-green/70' onClick={() => {}}>
          Start Game
        </Button>
        <Button className='bg-blue hover:bg-blue/70' onClick={() => {}}>
          Invite Friends
        </Button>
      </div>
    </div>
  )
}
export default Play
