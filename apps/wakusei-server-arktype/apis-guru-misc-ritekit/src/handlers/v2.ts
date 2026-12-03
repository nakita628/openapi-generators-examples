import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV2InstagramHashtagsCleaner = os
  .route({
    method: 'GET',
    path: '/v2/instagram/hashtags-cleaner',
    summary: 'Hashtags cleaner',
    description: 'Remove banned hashtags before posting to Instagram',
  })
  .input(type({ post: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
