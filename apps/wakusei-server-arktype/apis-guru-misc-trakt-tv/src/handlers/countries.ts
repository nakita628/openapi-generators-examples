import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCountriesType = os
  .route({
    method: 'GET',
    path: '/countries/{type}',
    tags: ['Countries'],
    summary: 'Get countries',
    description: 'Get a list of all countries, including names and codes.',
  })
  .input(type({ type: type("'movies' | 'shows'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
