import { os } from '@orpc/server'
import * as z from 'zod'

export const getGenresType = os
  .route({
    method: 'GET',
    path: '/genres/{type}',
    tags: ['Genres'],
    summary: 'Get genres',
    description: 'Get a list of all genres, including names and slugs.',
  })
  .input(z.object({ type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
