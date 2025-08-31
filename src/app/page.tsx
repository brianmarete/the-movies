'use client'

import { Button } from '@mui/material'
import { useQuery } from '@tanstack/react-query'

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ['test'],
    queryFn: async () => {
      return 'Hello from React Query!'
    },
  })

  return (
    <div className="p-6">
      <Button variant="contained" color="primary">
        MUI Button
      </Button>

      {isLoading ? <p className="text-gray-500">Loading...</p> : <p className="mt-4">{data}</p>}
    </div>
  )
}
