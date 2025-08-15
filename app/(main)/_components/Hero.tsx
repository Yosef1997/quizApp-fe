import { Button } from '@/components/ui/button'
import { UserRound, UsersRound } from 'lucide-react'

const Hero = () => {
  return (
    <div className='flex flex-col gap-y-3 md:gap-y-6 bg-blue items-center p-4 md:p-8'>
      <h2 className='text-2xl font-bold md:text-6xl text-white'>
        Test Your Knowledge!
      </h2>
      <p className='text-xs font-medium text-white md:text-lg text-center'>
        Challenge yourself or compete with friends in real-time quiz battles
      </p>
      <Button
        variant={'ghost'}
        className='bg-white text-blue font-bold w-full md:py-6'
      >
        <UserRound /> Play Solo
      </Button>
      <Button
        variant={'ghost'}
        className='bg-gold text-white font-bold w-full md:py-6'
      >
        <UsersRound /> Multiplayer Battle
      </Button>
    </div>
  )
}
export default Hero
