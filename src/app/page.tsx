'use client'

import { fetchPopularMovies } from '@/services/movieService'
import { Button } from '@mui/material'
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
      <Button variant="contained">MUI Test Button</Button>

      <ul className="mt-4 space-y-2">
        {data.results.slice(0, 5).map((movie: any) => (
          <li key={movie.id} className="p-2 border rounded-md">
            {movie.title}
          </li>
        ))}
      </ul>
    </div>
  )
}
