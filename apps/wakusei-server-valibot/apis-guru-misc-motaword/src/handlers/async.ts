import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ async_request_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
