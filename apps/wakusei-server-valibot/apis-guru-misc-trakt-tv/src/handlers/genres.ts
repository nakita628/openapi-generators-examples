import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGenresType = os
  .route({
    method: 'GET',
    path: '/genres/{type}',
    tags: ['Genres'],
    summary: 'Get genres',
    description: 'Get a list of all genres, including names and slugs.',
  })
  .input(v.object({ type: v.picklist(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
