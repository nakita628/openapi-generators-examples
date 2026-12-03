import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHealthz = os
  .route({
    method: 'GET',
    path: '/healthz',
    summary: 'Check Healthz',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
