import React from 'react'
import { Card, CardContent, Typography, Box, Rating } from '@mui/material'
import { Movie } from '@/lib/types'
import Link from 'next/link'
import Image from 'next/image'

export interface MovieCardProps {
  movie: Movie
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`

  return (
    <Link href={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
      <Card sx={{ maxWidth: 345, m: 2, borderRadius: 1, boxShadow: 3 }}>
        <Box sx={{ position: 'relative', width: '100%', height: 500 }}>
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            priority={false}
            style={{ objectFit: 'cover', borderTopLeftRadius: 4, borderTopRightRadius: 4 }}
          />
        </Box>
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {movie.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {movie.overview.length > 100 ? movie.overview.slice(0, 100) + '...' : movie.overview}
          </Typography>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Rating
              name="read-only"
              value={movie.vote_average / 2} // TMDB vote_average is out of 10, MUI Rating is out of 5
              precision={0.1}
              readOnly
            />
            <Typography variant="body2" color="text.secondary">
              {movie.release_date}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Link>
  )
}

export default MovieCard
