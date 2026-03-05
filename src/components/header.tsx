// Hooks
import Link from 'next/link'

export function Header() {
  return (
    <>
      <header className='w-full bg-background border-b'>
        <nav className='max-w-6xl mx-auto h-13 px-5 flex justify-between items-center'>
          <Link href='/' className='text-xl md:text-2xl font-semibold'>
            Dev<span className='text-red-500'>Games</span>
          </Link>

          <ul className='flex items-center gap-6'>
            <Link href='/' className='md:text-sm hover:text-red-500'>
              Jogos
            </Link>
            <Link href='/profile' className='md:text-sm hover:text-red-500'>
              Perfil
            </Link>
          </ul>
        </nav>
      </header>
    </>
  )
}
