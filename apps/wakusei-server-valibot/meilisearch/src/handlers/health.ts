import { os } from '@orpc/server'
import { HealthResponseSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Get Health',
    description:
      'The health check endpoint enables you to periodically test the health of your Meilisearch instance.',
    successDescription: 'Instance is healthy',
  })
  .output(HealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
