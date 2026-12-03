import { os } from '@orpc/server'
import { AlertsOutputBodySchema } from '../components'

export const getAlerts = os
  .route({
    method: 'GET',
    path: '/alerts',
    tags: ['alerts'],
    summary: 'Get active alerts',
    successDescription: 'Active alerts retrieved successfully.',
  })
  .output(AlertsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
