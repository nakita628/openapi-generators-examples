import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'GET /search',
    description: 'Search players by personaname.',
    successDescription: 'Success',
  })
  .input(z.object({ q: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
