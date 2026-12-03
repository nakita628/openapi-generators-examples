import { os } from '@orpc/server'

export const getTopups = os
  .route({
    method: 'GET',
    path: '/topups',
    tags: ['topups'],
    summary: 'List all account credit topups',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
