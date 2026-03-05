// Hooks
import Link from 'next/link'
import Image from 'next/image'

// Componentes
import { Container } from '@/components/container'
import { InputSearch } from '@/components/input-search'
import { Card } from '@/components/ui/card'
import { GameProps } from '@/types/game'

async function getData(title: string) {
  try {
    const decodeTitle = decodeURI(title)
    const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game&title=${decodeTitle}`)
    return res.json()
  } catch(error) {
    return null
  }
}

export default async function Search({
  params,
}: {
  params: Promise<{ title: string }>
}) {
  const { title } = await params
  const games: GameProps[] = await getData(title)

  return (
    <Container>
      <main className='py-5 grid gap-5'>
        <InputSearch />

        {!games && <p className='text-zinc-500'>Jogo não encontrado</p>}

        {games && (
          <div className='grid gap-5'>
            <p className='text-zinc-500'>Veja oque encontramos:</p>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {games.map(game => (
                <Card key={game.id} className='pt-0 overflow-hidden'>
                  <Link href={`/game/${game.id}`}>
                    <div className='relative w-full h-50 transition-all duration-300 hover:scale-105'>
                      <Image
                        src={game.image_url}
                        alt={game.title}
                        fill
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
          </div>
        )}
      </main>
    </Container>
  )
}