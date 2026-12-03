import { os } from '@orpc/server'
import { HealthSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Return managed services health',
    description: 'Return managed services health',
    successDescription: 'Success',
  })
  .output(HealthSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
