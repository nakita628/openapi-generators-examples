import { os } from '@orpc/server'
import { ServicesStatusSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['maintenance'],
    summary: 'Get status',
    description: 'Retrieves the status of the active services',
    successDescription: 'successful operation',
  })
  .output(ServicesStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
