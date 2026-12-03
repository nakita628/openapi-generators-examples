import { os } from '@orpc/server'
import { HealthResponseSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['health'],
    description: 'Get the IX-API service health status.',
    successDescription: 'Health Status Response',
  })
  .output(HealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
