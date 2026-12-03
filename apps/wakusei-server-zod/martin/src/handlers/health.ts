import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['crate::srv'],
    summary: 'Return 200 OK if healthy. Used for readiness and liveness probes.',
    successDescription: 'Service healthy',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
