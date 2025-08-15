'use client'
import { House, LayoutGrid, Play, Trophy } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'
import { usePathname, useRouter } from 'next/navigation'

const menus = [
  {
    label: 'Home',
    icon: <House />,
    link: '/',
  },
  {
    label: 'Categories',
    icon: <LayoutGrid />,
    link: '/categories',
  },
  {
    label: 'Play',
    icon: <Play />,
    link: '/play',
  },
  {
    label: 'Leaderboard',
    icon: <Trophy />,
    link: '/leaderboard',
  },
]

const Footer = () => {
  const router = useRouter()
  const pathName = usePathname()
  const [activeMenu, setActiveMenu] = useState<string>(pathName)

  const handleClick = (menu: string) => {
    setActiveMenu(menu)
    router.push(menu)
  }

  return (
    <div className='sticky bottom-0 bg-white md:py-8 py-4 sm:py-2 grid grid-cols-4'>
      {menus.map((e) => {
        const isActive = activeMenu === e.link
        return (
          <Button
            variant={'ghost'}
            key={e.label}
            onClick={() => handleClick(e.link)}
            className='flex flex-col items-center hover:bg-transparent hover:font-bold'
          >
            <div className={`${isActive ? 'text-blue' : 'text-dark-grey'}`}>
              {e.icon}
            </div>
            <p
              className={`text-xs md:text-lg ${
                isActive ? 'text-blue font-bold' : 'text-dark-grey'
              }`}
            >
              {e.label}
            </p>
          </Button>
        )
      })}
    </div>
  )
}
export default Footer
