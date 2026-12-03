import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBatch = os
  .route({
    method: 'GET',
    path: '/batch',
    summary: 'Batch Requests',
    description: 'Make up to 10 GET requests in a single, batched API call.',
    successDescription: 'Success',
  })
  .input(type({ urls: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
