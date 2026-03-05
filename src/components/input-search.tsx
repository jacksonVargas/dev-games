'use client'

// Hooks
import { useState } from 'react'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Componentes
import { Input } from './ui/input'
import { Button } from './ui/button'

export function InputSearch() {
  const [input, setInput] = useState<string>('')
  const router = useRouter()

  function handleSearch(event: React.ChangeEvent) {
    event.preventDefault()

    if(input === '') return

    router.push(`/game/search/${input}`)
  }

  return (
    <form onSubmit={handleSearch} className='flex items-center gap-2'>
      <Input
        type='text'
        placeholder='Pesquise seu jogo'
        value={input}
        onChange={event => setInput(event.target.value)}
        className='focus:border-none'
      />

      <Button type='submit' variant='outline'>
        <Search />
      </Button>
    </form>
  )
}
