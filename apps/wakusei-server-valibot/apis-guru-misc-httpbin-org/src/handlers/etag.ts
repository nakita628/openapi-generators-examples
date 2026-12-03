import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEtagEtag = os
  .route({
    method: 'GET',
    path: '/etag/{etag}',
    tags: ['Response inspection'],
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    successDescription: 'Normal response',
  })
  .input(v.object({ etag: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
