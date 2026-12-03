import { os } from '@orpc/server'
import { HealthCheckSchema } from '../components'

export const getHealthcheck = os
  .route({
    method: 'GET',
    path: '/Healthcheck',
    tags: ['Healthcheck'],
    summary: 'Get health check status',
    description: 'Returns the health status of the application',
    successDescription: 'The health check object.',
  })
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
