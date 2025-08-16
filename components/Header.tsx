import { Brain } from 'lucide-react'

const Header = () => {
  return (
    <div className='sticky top-0 bg-white flex items-center gap-x-4 p-4 md:p-8 border'>
      <div className='bg-blue rounded-md p-2 md:p-3 w-fit'>
        <Brain className='text-white' />
      </div>
      <h1 className='font-bold text-md md:text-lg'>QuizMaster</h1>
    </div>
  )
}
export default Header
