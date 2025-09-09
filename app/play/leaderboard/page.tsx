'use client'
import { leaders } from '@/app/leaderboard/page'
import LeaderboardCard from '@/components/LeaderboardCard'
import { Button } from '@/components/ui/button'
import { Flag } from 'lucide-react'

const LeaderBoard = () => {
  return (
    <div className='p-4 md:p-8'>
      <div className='bg-green rounded-full p-5 w-fit mx-auto'>
        <Flag color='white' />
      </div>
      <div className='mt-4 md:mt-12 text-center'>
        <h2 className='text-dark-grey font-bold text-lg md:text-3xl mb-4'>
          Quiz Complete!
        </h2>
        <p className='text-dark-grey font-bold text-lg md:text-3xl'>
          Score: {`8/10`}
        </p>
        <p className='text-dark-grey font-bold text-lg md:text-3xl'>
          Time: {`2m10s`}
        </p>
        <p className='text-dark-grey font-bold text-lg md:text-3xl'>
          Accuracy: {`80%`}
        </p>
      </div>
      <div>
        <h2 className='font-bold text-sm md:text-lg'>Leaderboard</h2>
        <div>
          {leaders.map((leader, idx) => {
            return <LeaderboardCard key={leader.id} {...leader} id={idx + 1} />
          })}
        </div>
      </div>
      <div className='w-full flex justify-center gap-x-8 mt-4 md:mt-14'>
        <Button
          className='bg-green hover:bg-green/70 md:p-8'
          onClick={() => {}}
        >
          Play Again
        </Button>
        <Button className='bg-blue hover:bg-blue/70 md:p-8' onClick={() => {}}>
          Share Result
        </Button>
      </div>
    </div>
  )
}
export default LeaderBoard
