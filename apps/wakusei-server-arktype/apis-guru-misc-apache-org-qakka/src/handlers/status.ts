import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['status'],
    summary: 'Status of webapp.',
    successDescription: 'successful operation',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
