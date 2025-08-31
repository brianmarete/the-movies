import React from 'react'
import { Box, Skeleton } from '@mui/material'

interface MovieGridSkeletonProps {
  count?: number
}

const MovieGridSkeleton: React.FC<MovieGridSkeletonProps> = ({ count = 6 }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        overflowX: 'auto',
        '&::-webkit-scrollbar': { display: 'none' },
        gap: 2,
        p: 2,
      }}
    >
      {Array.from(new Array(count)).map((_, index) => (
        <Box
          key={index}
          sx={{
            flex: '0 0 auto',
            width: { xs: '70%', sm: '40%', md: '25%', lg: '20%' },
          }}
        >
          <Skeleton
            variant="rectangular"
            width="100%"
            height={300} // Adjust to your MovieCard height
            sx={{ borderRadius: 2 }}
          />
          <Skeleton width="60%" sx={{ mt: 1 }} />
          <Skeleton width="40%" />
        </Box>
      ))}
    </Box>
  )
}

export default MovieGridSkeleton
