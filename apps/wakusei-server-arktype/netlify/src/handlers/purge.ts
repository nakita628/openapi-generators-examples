import { os } from '@orpc/server'
import { PurgeSchema } from '../components'

export const postPurge = os
  .route({
    method: 'POST',
    path: '/purge',
    tags: ['purge'],
    summary: 'Purge cached content',
    description: "Purges cached content from Netlify's CDN. Supports purging by Cache-Tag.",
    successStatus: 202,
    successDescription:
      'Accepted. The purge is queued and propagates across the CDN asynchronously. The response has no body and there is no status resource to poll for completion.',
  })
  .input(PurgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
