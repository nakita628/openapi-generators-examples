import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchRequestSchema, SearchResponseSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['Channels', 'Messages'],
    summary: 'Search messages',
    description: 'Search messages across channels',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      payload: v.optional(
        v.pipe(SearchRequestSchema, v.description('JSON object with search payload')),
      ),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
