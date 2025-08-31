import React from 'react'
import { Grid } from '@mui/material'
import { motion } from 'framer-motion'
import MovieCard from './MovieCard'
import { Movie } from '@/lib/types'

interface MovieGridProps {
  movies: Movie[]
}

const MotionGridItem = motion(Grid)

const MovieGrid: React.FC<MovieGridProps> = ({ movies }) => {
  return (
    <Grid container spacing={2} justifyContent="center">
      {movies.map((movie) => (
        <MotionGridItem
          key={movie.id}
          item
          xs={12}
          sm={6}
          md={4}
          lg={3}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'tween', duration: 0.2 }}
        >
          <MovieCard movie={movie} />
        </MotionGridItem>
      ))}
    </Grid>
  )
}

export default MovieGrid
