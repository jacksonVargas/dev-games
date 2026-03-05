// Hooks
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { GameProps } from '@/types/game'

// Componentes
import { Container } from '@/components/container'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'


interface PropsParams {
  params: {
    id: string
  }
}

async function getData(id: string) {
  try {
    const response = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game&id=${id}`, { cache: 'no-store' })

    if (!response.ok) {
      return null
    }

    const data: GameProps = await response.json()
    return data
  } catch {
    return null
  }
}

export default async function Game({ params }: PropsParams) {
  const data = await getData(params.id)

  if (!data) {
    redirect('/')
  }

  return (
    <Container>
      <main className='py-5 grid gap-5'>
        <Card className='relative w-full h-100 border rounded bg-black'>
          <Image src={data.image_url} alt={data.title} fill priority className='object-cover rounded w-full h-full opacity-50' />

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
