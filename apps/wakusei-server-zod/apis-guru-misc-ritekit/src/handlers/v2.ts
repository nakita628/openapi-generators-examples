import { os } from '@orpc/server'
import * as z from 'zod'

export const getV2InstagramHashtagsCleaner = os
  .route({
    method: 'GET',
    path: '/v2/instagram/hashtags-cleaner',
    summary: 'Hashtags cleaner',
    description: 'Remove banned hashtags before posting to Instagram',
  })
  .input(z.object({ post: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
