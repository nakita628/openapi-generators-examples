import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      query: type('string'),
      'include[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'projects' | 'documents' | 'strings'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
  .input(type({ async_request_key: type('string') }))
  .output(AsyncOperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
