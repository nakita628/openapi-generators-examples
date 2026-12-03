import { os } from '@orpc/server'
import { type } from 'arktype'

export const getReadyz = os
  .route({
    method: 'GET',
    path: '/readyz',
    summary: 'Check Readyz',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
