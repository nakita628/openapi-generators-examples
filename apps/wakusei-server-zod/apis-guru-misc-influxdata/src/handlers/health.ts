import { os } from '@orpc/server'
import { HealthCheckSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Get the health of an instance',
    successDescription: 'The instance is healthy',
  })
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
