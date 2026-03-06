// Hooks
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { GameProps } from '@/types/game'
import { Metadata } from 'next'

// Componentes
import { Container } from '@/components/container'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface PropsParams {
  params: Promise<{ id: string }>
}

// Gerando metadata dinâmico
export async function generateMetadata({ params }: PropsParams): Promise<Metadata> {
  const { id } = await params
  const data: GameProps = await getData(id)

  if(!data) {
    return {
      title: 'DevGames'
    }
  }

  const description = data.description.length > 160 ? data.description.slice(0, 157) + '...' : data.description

  return {
    title: data.title,
    description,
    openGraph: {
      title: data.title,
      description,
      images: [data.image_url],
    },
  }
}

async function getData(id: string) {
  const res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game&id=${id}`, { cache: 'no-store' })

  if (!res.ok) {
    throw new Error(`Falha ao buscar as informações do jogo: ${res.status}`)
  }

  return res.json()
}

export default async function Game({ params }: PropsParams) {
  const { id } = await params
  const data: GameProps = await getData(id)

  if (!data) {
    redirect('/')
  }

  return (
    <Container>
      <main className='py-5 grid gap-5'>
        <Card className='relative w-full h-100 border rounded bg-black'>
          <Image
            src={data.image_url}
            alt={data.title}
            fill
            priority
            sizes='(max-width: 768px), 100vw, 33vw'
            className='object-cover rounded w-full h-full opacity-50'
          />

          <div className='absolute bottom-5 left-5'>
            <p className='text-xl font-semibold text-shadow-md'>{data.title}</p>
          </div>
        </Card>

        <Card>
          <CardContent className='grid gap-4'>
            <div className='space-y-2'>
              <h1 className='text-lg font-semibold'>{data.title}</h1>
              <p className='md:text-sm text-zinc-500'>{data.description}</p>
            </div>

            <div className='space-y-2'>
              <h2 className='text-lg font-semibold'>Plataformas</h2>
              <ul className='flex flex-wrap gap-2'>
                {data.platforms.map(item => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </ul>
            </div>

            <div className='space-y-2'>
              <h2 className='text-lg font-semibold'>Categorias</h2>
              <ul className='flex flex-wrap gap-2'>
                {data.categories.map(item => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </ul>
            </div>

            <div className='space-y-2'>
              <h2 className='text-lg font-semibold'>Data de lançamento</h2>
              <Badge>{data.release}</Badge>
            </div>
          </CardContent>
        </Card>
      </main>
    </Container>
  )
}
