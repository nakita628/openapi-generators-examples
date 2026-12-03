import { os } from '@orpc/server'

export const postRequestApiKey = os
  .route({
    method: 'POST',
    path: '/requestApiKey',
    tags: ['Request Api Key'],
    summary: 'requestApiKey',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
