import Image from 'next/image'

interface LeaderboardProps {
  id: number | 1 | 2 | 3
  image: string
  name: string
  bio: string
  point: number | string
}

const idClasses: Record<LeaderboardProps['id'], { bg: string }> = {
  1: { bg: 'bg-gold' },
  2: { bg: 'bg-silver' },
  3: { bg: 'bg-bronze' },
}

const LeaderboardCard: React.FC<LeaderboardProps> = ({
  id,
  image,
  name,
  bio,
  point,
}) => {
  const { bg } = idClasses[id]
  return (
    <div className='flex bg-white rounded-md items-center justify-between p-4 mt-4'>
      <div className='flex items-center gap-x-4'>
        <div className={`${bg} px-2 rounded-full text-white`}>{id}</div>
        <Image src={image} alt={name} width={48} height={48} priority />
        <div>
          <p className='font-bold text-sm md:text-lg'>{name}</p>
          <p className='text-dark-grey text-xs md:text-sm'>{bio}</p>
        </div>
      </div>
      <p className='text-blue font-bold'>{point}</p>
    </div>
  )
}
export default LeaderboardCard
