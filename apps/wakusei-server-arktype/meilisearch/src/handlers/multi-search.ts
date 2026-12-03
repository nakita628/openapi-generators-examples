import { os } from '@orpc/server'
import { FederatedSearchResultSchema, FederatedSearchSchema } from '../components'

export const postMultiSearch = os
  .route({
    method: 'POST',
    path: '/multi-search',
    tags: ['Multi-search'],
    summary: 'Perform a multi-search',
    description:
      'Bundle multiple search queries in a single API request. Use this endpoint to search through multiple indexes at once.',
    successDescription: 'Federated multi-search',
  })
  .input(FederatedSearchSchema)
  .output(FederatedSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
