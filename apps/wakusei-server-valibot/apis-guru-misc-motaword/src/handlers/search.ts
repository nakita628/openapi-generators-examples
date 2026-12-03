import { os } from '@orpc/server'
import * as v from 'valibot'
import { AsyncOperationStatusSchema, SearchEverywhereResultSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['Search'],
    summary: 'Search everything in your account',
    description:
      'Search through everything in your account, from projects to documents, from source strings to translations...',
    successDescription: 'Search result for multiple entities and paging',
  })
  .input(
    v.object({
      query: v.string(),
      'include[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['projects', 'documents', 'strings'])),
        ),
      ),
      page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
      ),
      per_page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      ),
    }),
  )
  .output(SearchEverywhereResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchDocumentsReindex = os
  .route({
    method: 'POST',
    path: '/search/documents/reindex',
    tags: ['Search'],
    summary: 'Reindex for search all of the client source and translation documents.',
    successDescription: 'Async operation status. Use the key to query status of this operation.',
  })
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchDocumentsReindexStatus = os
  .route({
    method: 'GET',
    path: '/search/documents/reindex/status',
    tags: ['Search'],
    summary: 'Check reindex status of the client source and translation documents.',
    successDescription: 'Async operation status. Use the key to query status of this operation.',
  })
  .input(v.object({ async_request_key: v.string() }))
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
