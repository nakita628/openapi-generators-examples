import { os } from '@orpc/server'

export const getLivez = os
  .route({
    method: 'GET',
    path: '/livez',
    tags: ['Service'],
    summary: 'Kubernetes livez endpoint',
    description:
      'Kubernetes liveness probe. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/healthz`. A failure indicates the process is unresponsive and should be restarted.',
    successDescription: 'Healthz response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
