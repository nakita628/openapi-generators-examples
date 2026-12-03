import { os } from '@orpc/server'
import { ApiHealthStatusSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['API Information'],
    summary: 'Service health',
    description: 'Tests basic health of the service',
    successDescription: 'Health status',
  })
  .output(ApiHealthStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
