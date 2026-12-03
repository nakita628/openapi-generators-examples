import { os } from '@orpc/server'
import { HealthStatusSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['health'],
    summary: 'Checks if Typesense server is ready to accept requests.',
    description: 'Checks if Typesense server is ready to accept requests.',
    successDescription: 'Search service is ready for requests.',
  })
  .output(HealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
