import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Stats'],
    summary: 'Health',
    description: 'Health',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
