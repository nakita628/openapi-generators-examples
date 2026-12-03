import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'payload?': SearchRequestSchema.describe('JSON object with search payload') }))
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
