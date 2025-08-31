'use client'

import MovieGrid from '@/components/MovieGrid'
import MovieGridSkeleton from '@/components/MovieGridSkeleton'
import { fetchPopularMovies } from '@/services/movieService'
import { useQuery } from '@tanstack/react-query'
import { useSession, signIn, signOut } from 'next-auth/react'

export default function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['movies'],
    queryFn: fetchPopularMovies,
  })

  const { data: session } = useSession()

  if (!session) {
    return <button onClick={() => signIn('github')}>Sign in with GitHub</button>
  }

  if (error instanceof Error) return <p>Error: {error.message}</p>

  return (
    <div className="p-6">
      <div>
        <p>Signed in as {session.user?.email}</p>
        <button onClick={() => signOut()}>Sign out</button>
      </div>
      <h1 className="text-xl font-bold mb-4">Popular Movies</h1>

      {isLoading ? <MovieGridSkeleton count={8} /> : <MovieGrid movies={data.results} />}
    </div>
  )
}
