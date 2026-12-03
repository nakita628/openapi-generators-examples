import { os } from '@orpc/server'
import { HealthControllerCheck200ResponseSchema } from '../components'

export const getHealth = os
  .route({ method: 'GET', path: '/health', tags: ['Health'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthReady = os
  .route({
    method: 'GET',
    path: '/health/ready',
    tags: ['Health'],
    successDescription: 'The Health Check is successful',
  })
  .output(HealthControllerCheck200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
