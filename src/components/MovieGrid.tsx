import React, { useRef, useState, useEffect } from 'react'
import { Box, IconButton } from '@mui/material'
import { motion } from 'framer-motion'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import MovieCard from './MovieCard'
import { Movie } from '@/lib/types'

interface MovieGridProps {
  movies: Movie[]
}

const MotionBox = motion(Box)

const MovieGrid: React.FC<MovieGridProps> = ({ movies }) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(false)

  // Scroll handler to toggle arrows
  const handleScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    setShowLeft(scrollLeft > 0)
    setShowRight(scrollLeft + clientWidth < scrollWidth - 1)
  }

  // Scroll function
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth
      scrollRef.current.scrollTo({
        left: scrollLeft + scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  // Run on mount & whenever window resizes
  useEffect(() => {
    handleScroll()
    const current = scrollRef.current
    if (current) current.addEventListener('scroll', handleScroll)

    window.addEventListener('resize', handleScroll)
    return () => {
      if (current) current.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <Box position="relative" width="100%">
      {/* Left arrow */}
      {showLeft && (
        <IconButton
          onClick={() => scroll('left')}
          sx={{
            position: 'absolute',
            left: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
          }}
        >
          <LuChevronLeft />
        </IconButton>
      )}

      {/* Scroll container */}
      <Box
        ref={scrollRef}
        sx={{
          display: 'flex',
          overflowX: 'auto',
          scrollBehavior: 'smooth',
          '&::-webkit-scrollbar': { display: 'none' }, // hide scrollbar
          gap: 2,
          p: 2,
        }}
      >
        {movies.map((movie) => (
          <MotionBox
            key={movie.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'tween', duration: 0.2 }}
            sx={{ flex: '0 0 auto', width: { xs: '70%', sm: '40%', md: '25%', lg: '20%' } }}
          >
            <MovieCard movie={movie} />
          </MotionBox>
        ))}
      </Box>

      {/* Right arrow */}
      {showRight && (
        <IconButton
          onClick={() => scroll('right')}
          sx={{
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 2,
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
          }}
        >
          <LuChevronRight />
        </IconButton>
      )}
    </Box>
  )
}

export default MovieGrid
