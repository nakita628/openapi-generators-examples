import { os } from '@orpc/server'
import { HealthResponseSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['health'],
    summary: 'Returns process liveness and uptime without a backend RPC.',
    successDescription: 'Gateway liveness and uptime',
  })
  .output(HealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
