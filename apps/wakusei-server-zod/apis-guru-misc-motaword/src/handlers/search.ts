import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string(),
      'include[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['projects', 'documents', 'strings'])),
        )
        .exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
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
  .input(z.object({ async_request_key: z.string() }))
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
