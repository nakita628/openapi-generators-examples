import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV2InstagramHashtagsCleaner = os
  .route({
    method: 'GET',
    path: '/v2/instagram/hashtags-cleaner',
    summary: 'Hashtags cleaner',
    description: 'Remove banned hashtags before posting to Instagram',
  })
  .input(v.object({ post: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
