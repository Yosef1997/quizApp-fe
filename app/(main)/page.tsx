import Leaderboard from './_components/Leaderboard'
import Hero from './_components/Hero'
import SelectCategory from './_components/SelectCategory'

export default function Home() {
  return (
    <div>
      <Hero />
      <SelectCategory />
      <Leaderboard />
    </div>
  )
}
