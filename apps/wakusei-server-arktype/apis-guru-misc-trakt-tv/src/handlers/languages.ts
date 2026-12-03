import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLanguagesType = os
  .route({
    method: 'GET',
    path: '/languages/{type}',
    tags: ['Languages'],
    summary: 'Get languages',
    description: 'Get a list of all langauges, including names and codes.',
  })
  .input(type({ type: type("'movies' | 'shows'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
