import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSubscribe = os
  .route({
    method: 'POST',
    path: '/subscribe',
    successStatus: 201,
    successDescription: 'Created subscription to webhook',
  })
  .input(type({ 'url?': 'string.url' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
