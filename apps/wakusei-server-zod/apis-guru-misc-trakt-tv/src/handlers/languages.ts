import { os } from '@orpc/server'
import * as z from 'zod'

export const getLanguagesType = os
  .route({
    method: 'GET',
    path: '/languages/{type}',
    tags: ['Languages'],
    summary: 'Get languages',
    description: 'Get a list of all langauges, including names and codes.',
  })
  .input(z.object({ type: z.enum(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
