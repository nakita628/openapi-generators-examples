import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'GET /search',
    description: 'Search players by personaname.',
    successDescription: 'Success',
  })
  .input(type({ q: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
