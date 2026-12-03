import { os } from '@orpc/server'
import * as z from 'zod'

export const getCountriesType = os
  .route({
    method: 'GET',
    path: '/countries/{type}',
    tags: ['Countries'],
    summary: 'Get countries',
    description: 'Get a list of all countries, including names and codes.',
  })
  .input(z.object({ type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
