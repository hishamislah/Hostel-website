import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Frown } from 'lucide-react'
 
export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[70vh] text-center">
      <Frown className="h-24 w-24 text-muted-foreground" />
      <h1 className="mt-8 font-headline text-4xl font-bold">404 - Page Not Found</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Sorry, the page you are looking for does not exist.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Return to Home</Link>
      </Button>
    </div>
  )
}
