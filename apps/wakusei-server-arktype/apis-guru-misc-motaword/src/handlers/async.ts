import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAsyncDownload = os
  .route({
    method: 'GET',
    path: '/async/download',
    tags: ['Async'],
    summary: 'Download result of an async operation',
    description:
      'Download the result of an async operation that you have requested in other endpoints.',
    successDescription: 'File',
  })
  .input(type({ async_request_key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
