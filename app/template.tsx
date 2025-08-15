import Footer from '@/components/Footer'
import Header from '@/components/Header'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className='min-h-screen flex flex-col bg-background'>
      <Header />
      <div className='flex-1'>{children}</div>
      <Footer />
    </div>
  )
}
