import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGenresType = os
  .route({
    method: 'GET',
    path: '/genres/{type}',
    tags: ['Genres'],
    summary: 'Get genres',
    description: 'Get a list of all genres, including names and slugs.',
  })
  .input(type({ type: type("'movies' | 'shows'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
