import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['metadata'],
    summary: 'Get the status of the API',
    successDescription: 'default',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
