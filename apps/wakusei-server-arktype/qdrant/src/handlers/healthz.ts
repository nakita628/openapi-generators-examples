import { os } from '@orpc/server'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    tags: ['Service'],
    summary: 'Kubernetes healthz endpoint',
    description:
      'Liveness-style health check. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/livez`. Use it only to detect whether the process is up and responsive.',
    successDescription: 'Healthz response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
