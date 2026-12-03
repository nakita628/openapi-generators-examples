import { os } from '@orpc/server'
import { PagedListResponseWithTimeSchema, SearchRequestSchema } from '../components'

export const postSearch = os
  .route({
    method: 'POST',
    path: '/search',
    tags: ['Search'],
    summary: 'Search entities',
    description:
      'Using search API you can search vRealize Network Insight entities by specifying entity type and filter expression.\nA filter expression is a predicate expression (similar to SQL where clause) used to define the search criteria.\nPlease refer to API Guide on details of how to construct filter expression. A successful search request will return a\nlist of entity ids that matches the search criteria.',
    successDescription: 'Success',
  })
  .input(SearchRequestSchema)
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
