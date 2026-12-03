import { os } from '@orpc/server'
import * as z from 'zod'
import { TopSearchesSchema } from '../components'

export const getTopSearches = os
  .route({
    method: 'GET',
    path: '/top_searches',
    tags: ['Autocomplete'],
    summary: 'Get list of the 10 most searched terms',
    description: 'Lists the 10 most searched terms.',
  })
  .input(z.object({ locale: z.string().nullable().exactOptional() }))
  .output(TopSearchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
