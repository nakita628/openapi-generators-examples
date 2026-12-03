import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Miscellaneous'],
    description: 'healthcheck endpoint',
  })
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
