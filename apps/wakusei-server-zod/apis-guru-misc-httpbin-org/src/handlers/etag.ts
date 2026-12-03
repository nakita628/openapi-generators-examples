import { os } from '@orpc/server'
import * as z from 'zod'

export const getEtagEtag = os
  .route({
    method: 'GET',
    path: '/etag/{etag}',
    tags: ['Response inspection'],
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    successDescription: 'Normal response',
  })
  .input(z.object({ etag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
