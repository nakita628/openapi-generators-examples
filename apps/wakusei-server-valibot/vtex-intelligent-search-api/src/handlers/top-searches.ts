import { os } from '@orpc/server'
import * as v from 'valibot'
import { TopSearchesSchema } from '../components'

export const getTopSearches = os
  .route({
    method: 'GET',
    path: '/top_searches',
    tags: ['Autocomplete'],
    summary: 'Get list of the 10 most searched terms',
    description: 'Lists the 10 most searched terms.',
  })
  .input(v.object({ locale: v.optional(v.nullable(v.string())) }))
  .output(TopSearchesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
