import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ async_request_key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
