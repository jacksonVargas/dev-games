import { ModeToggle } from './mode-toggle'

export function Footer() {
  return (
    <footer className='w-full bg-background border-t'>
      <div className='max-w-6xl mx-auto py-5 px-5 flex justify-between items-center'>
        <p className='text-zinc-500 text-sm'>&copy; {new Date().getFullYear()} DevGames</p>
        <ModeToggle />
      </div>
    </footer>
  )
}