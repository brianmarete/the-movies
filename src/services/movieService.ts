import { tmdbApiClient } from '@/lib/apiClient'

export async function fetchPopularMovies() {
  const response = await tmdbApiClient.get('/movie/popular')
  return response.data
}

export async function searchMovies(query: string) {
  const response = await tmdbApiClient.get('/search/movie', {
    params: { query },
  })
  return response.data
}

export async function fetchMovieDetails(id: string) {
  const response = await tmdbApiClient.get(`/movie/${id}`)
  return response.data
}