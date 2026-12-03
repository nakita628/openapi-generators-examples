import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchResultSchema,
} from '../components'

export const postMultiSearch = os
  .route({
    method: 'POST',
    path: '/multi_search',
    tags: ['documents'],
    summary: 'send multiple search requests in a single HTTP request',
    description:
      'This is especially useful to avoid round-trip network latencies incurred otherwise if each of these requests are sent in separate HTTP requests. You can also use this feature to do a federated search across multiple collections in a single HTTP request.',
    successDescription: 'Search results',
  })
  .input(
    type({
      multiSearchParameters: MultiSearchParametersSchema,
      'union?': type('boolean').describe(
        'When true, merges the search results from each search query into a single ordered set of hits.',
      ),
      'remove_duplicates?': type('boolean').describe(
        'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
      ),
      searches: type(MultiSearchCollectionParametersSchema).array(),
    }),
  )
  .output(MultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
