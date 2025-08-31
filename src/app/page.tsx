'use client'

import MovieGrid from '@/components/MovieGrid'
import { fetchPopularMovies } from '@/services/movieService'
import { useQuery } from '@tanstack/react-query'

export default function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['movies'],
    queryFn: fetchPopularMovies,
  })
  if (isLoading) return <p className="text-gray-500">Loading movies...</p>
  if (error instanceof Error) return <p>Error: {error.message}</p>

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Popular Movies</h1>

      <MovieGrid movies={data.results} />
    </div>
  )
}
