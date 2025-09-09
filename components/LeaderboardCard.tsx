import Image from 'next/image'

interface LeaderboardProps {
  id: number
  image: string
  name: string
  bio: string
  point: number | string
}

const LeaderboardCard: React.FC<LeaderboardProps> = ({
  id,
  image,
  name,
  bio,
  point,
}) => {
  return (
    <div className='flex bg-white rounded-md items-center justify-between p-4 mt-4'>
      <div className='flex items-center gap-x-4'>
        <div
          className={`${
            id === 1
              ? 'bg-gold'
              : id === 2
              ? 'bg-silver'
              : id === 3
              ? 'bg-bronze'
              : 'bg-dark-grey'
          } w-7 h-7 rounded-full flex items-center justify-center text-white`}
        >
          {id}
        </div>
        <Image src={image} alt={name} width={48} height={48} priority />
        <div>
          <p className='font-bold text-sm md:text-lg'>{name}</p>
          <p className='text-dark-grey text-xs md:text-sm'>{bio ?? ''}</p>
        </div>
      </div>
      <p className='text-blue font-bold'>{point}</p>
    </div>
  )
}
export default LeaderboardCard
