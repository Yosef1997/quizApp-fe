import CategoryCard from '@/components/CategoryCard'
import { categories } from '../(main)/_components/SelectCategory'
import RouletteWheel from '@/components/RouletteWheel'

const Categories = () => {
  return (
    <div className='p-4 md:p-8'>
      <h2 className='font-bold text-md md:text-lg mb-4 md:mb-10'>
        Select Category
      </h2>
      <div className='grid md:grid-cols-2 gap-4 md:gap-8 p-4 md:p-8'>
        {categories.map((e) => {
          return <CategoryCard key={e.label} {...e} />
        })}
      </div>
      <div>
        <RouletteWheel options={['Geograhy', 'Science', 'Sports', 'History']} />
      </div>
    </div>
  )
}
export default Categories
