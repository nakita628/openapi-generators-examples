import { os } from '@orpc/server'
import * as z from 'zod'

export const getBatch = os
  .route({
    method: 'GET',
    path: '/batch',
    summary: 'Batch Requests',
    description: 'Make up to 10 GET requests in a single, batched API call.',
    successDescription: 'Success',
  })
  .input(z.object({ urls: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
