import CategoryCard from '@/components/CategoryCard'
import { Button } from '@/components/ui/button'
import { Dices, Globe, FlaskConical, Landmark, Volleyball } from 'lucide-react'

export const categories = [
  {
    icon: <Globe />,
    label: 'Geography',
    description: 'World capitals & landmarks',
    color: 'error',
  },
  {
    icon: <FlaskConical />,
    label: 'Science',
    description: 'Physics, chemistry & biology',
    color: 'blue',
  },
  {
    icon: <Landmark />,
    label: 'History',
    description: 'Ancient to modern times',
    color: 'purple',
  },
  {
    icon: <Volleyball />,
    label: 'Sports',
    description: 'Games & athletics',
    color: 'green',
  },
]

const SelectCategory = () => {
  return (
    <div className='bg-background'>
      <div className='flex justify-between items-center p-4 md:p-8'>
        <h2 className='font-bold text-sm md:text-lg'>Choose Category</h2>
        <Button variant={'link'} className='bg-green text-white font-bold'>
          <Dices />
          Random Spin
        </Button>
      </div>
      <div className='grid md:grid-cols-2 gap-4 md:gap-8 p-4 md:p-8'>
        {categories.map((e) => {
          return <CategoryCard key={e.label} {...e} />
        })}
      </div>
    </div>
  )
}
export default SelectCategory
