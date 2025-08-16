import { Button } from './ui/button'

interface Category {
  icon: React.ReactNode
  label: string
  description: string
  color: string | 'error' | 'blue' | 'green' | 'purple'
}

const colorClasses: Record<Category['color'], { bg: string; text: string }> = {
  error: { bg: 'bg-error/30', text: 'text-error' },
  blue: { bg: 'bg-blue/30', text: 'text-blue' },
  green: { bg: 'bg-green/30', text: 'text-green' },
  purple: { bg: 'bg-purple/30', text: 'text-purple' },
}

const CategoryCard: React.FC<Category> = ({
  icon,
  label,
  description,
  color,
}) => {
  const { bg, text } = colorClasses[color]
  return (
    <Button
      variant={'ghost'}
      className='bg-white flex flex-col items-center py-4 md:py-6 rounded-md h-fit'
    >
      <div className={`${bg} ${text} rounded-md p-3`}>{icon}</div>
      <p className='text-black font-bold text-sm md:text-lg'>{label}</p>
      <p className='text-dark-grey text-xs md:text-md'>{description}</p>
    </Button>
  )
}
export default CategoryCard
