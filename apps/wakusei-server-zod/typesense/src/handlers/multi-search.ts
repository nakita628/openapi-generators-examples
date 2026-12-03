import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      multiSearchParameters: MultiSearchParametersSchema,
      union: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When true, merges the search results from each search query into a single ordered set of hits.',
        })
        .exactOptional(),
      remove_duplicates: z
        .boolean()
        .default(true)
        .meta({
          description:
            'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
        })
        .exactOptional(),
      searches: z.array(MultiSearchCollectionParametersSchema),
    }),
  )
  .output(MultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
