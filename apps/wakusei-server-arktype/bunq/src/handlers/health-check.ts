import { os } from '@orpc/server'
import { type } from 'arktype'
import { HealthCheckListingSchema } from '../components'

export const getHealthCheck = os
  .route({
    method: 'GET',
    path: '/health-check',
    tags: ['health-check'],
    description: 'Basic health check for uptime and instance health monitoring.',
    successDescription: 'Basic health check for uptime and instance health monitoring.',
  })
  .output(type(HealthCheckListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
