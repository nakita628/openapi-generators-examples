import { os } from '@orpc/server'
import { StatusResponseSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['System'],
    summary: 'Service status',
    description: 'Get the API service status',
    successDescription: 'Status listing',
  })
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
