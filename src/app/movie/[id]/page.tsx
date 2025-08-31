'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchMovieDetails } from '@/services/movieService'
import { useParams } from 'next/navigation'
import { CircularProgress, Typography, Box, Rating } from '@mui/material'
import Image from 'next/image'

export default function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>() // get ID from URL

  const { data, isLoading, error } = useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMovieDetails(id),
    enabled: !!id,
  })

  if (isLoading) return <CircularProgress />
  if (error instanceof Error) return <p>Error: {error.message}</p>
  if (!data) return <p>No movie found.</p>

  const posterUrl = `https://image.tmdb.org/t/p/w500${data.poster_path}`

  return (
    <Box p={4}>
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={4}>
        <Box sx={{ position: 'relative', width: 300, height: 450, flexShrink: 0 }}>
          <Image
            src={posterUrl}
            alt={data.title}
            fill
            priority
            style={{ objectFit: 'cover', borderRadius: 8 }}
          />
        </Box>{' '}
        <Box>
          <Typography variant="h4" gutterBottom>
            {data.title}
          </Typography>
          <Typography variant="body1" gutterBottom>
            {data.overview}
          </Typography>

          <Box display="flex" alignItems="center" gap={2} mt={2}>
            <Rating value={data.vote_average / 2} precision={0.1} readOnly />
            <Typography variant="body2" color="text.secondary">
              {data.release_date}
            </Typography>
          </Box>

          <Typography variant="subtitle1" mt={2}>
            Runtime: {data.runtime} mins
          </Typography>
          <Typography variant="subtitle1">
            Genres: {data.genres.map((g: any) => g.name).join(', ')}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
