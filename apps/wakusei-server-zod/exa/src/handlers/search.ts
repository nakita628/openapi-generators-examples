import { os } from '@orpc/server'
import { SearchRequestSchema, SearchResponseSchema } from '../components'

export const postSearch = os
  .route({
    method: 'POST',
    path: '/search',
    summary: 'Search',
    description:
      'Perform a search with an Exa prompt-engineered query and retrieve a list of relevant results. Optionally get contents.',
  })
  .input(SearchRequestSchema)
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
