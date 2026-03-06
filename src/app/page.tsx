// Hooks
import Link from 'next/link'
import Image from 'next/image'

// Componentes
import { Container } from '@/components/container'
import { GameProps } from '@/types/game'
import { Card } from '@/components/ui/card'
import { InputSearch } from '@/components/input-search'

// Buscando o jogo do dia
async function getDailyGame() {
  const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game_day`, { next: { revalidate: 320 } })

  if (!res.ok) {
    throw new Error(`Falha na API: ${res.status}`)
  }

  return res.json()
}

// Buscando todos os jogos
async function getGameData() {
  const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=games`, { next: { revalidate: 320 } })

  if (!res.ok) {
    return []
  }

  return res.json()
}

export default async function Home() {
  const dailyGame: GameProps = await getDailyGame()
  const games: GameProps[] = await getGameData()

  return (
    <Container>
      <main className='grid gap-5 py-5'>
        <Link href={`/game/${dailyGame.id}`}>
          <Card className='relative w-full h-100 border rounded bg-black transition-all duration-300 hover:scale-102'>
            <Image
              src={dailyGame.image_url}
              alt={dailyGame.title}
              fill
              priority
              className='object-cover rounded w-full h-full opacity-50'
            />

            <div className='absolute bottom-5 left-5'>
              <p className='text-xl font-semibold text-shadow-md'>{dailyGame.title}</p>
            </div>
          </Card>
        </Link>

        <InputSearch />

        <h3 className='text-lg'>Jogos para conhecer</h3>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {games.map(game => (
            <Card key={game.id} className='pt-0 overflow-hidden'>
              <Link href={`/game/${game.id}`}>
                <div className='relative w-full h-50 transition-all duration-300 hover:scale-105'>
                  <Image
                    src={game.image_url}
                    alt={game.title}
                    fill
                    sizes='(max-width: 768px), 100vw, 33vw'
                    className='object-cover rounded-t-xl'
                  />
                </div>
              </Link>

              <div className='px-5'>
                <h3 className='line-clamp-1'>{game.title}</h3>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </Container>
  )
}
