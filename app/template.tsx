import Footer from '@/components/Footer'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className='min-h-screen p-8 pb-20 gap-16 sm:p-20'>
      {children}
      <Footer />
    </div>
  )
}
