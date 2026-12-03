import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      payload: SearchRequestSchema.meta({
        description: 'JSON object with search payload',
      }).exactOptional(),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
