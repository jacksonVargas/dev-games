import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className='w-full h-screen grid place-items-center px-5'>
      <Card className='w-full max-w-100'>
        <CardContent className='text-center'>
          <h3 className='text-3xl mb-1 text-red-500'>Erro 404</h3>
          <p className='text-zinc-500 mb-5'>Página não encontrada</p>
          <Link href='/'>
            <Button type='button' variant='outline'>Voltar</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}