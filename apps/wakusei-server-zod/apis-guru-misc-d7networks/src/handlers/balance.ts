import { os } from '@orpc/server'

export const getBalance = os
  .route({
    method: 'GET',
    path: '/balance',
    summary: 'Balance',
    description: 'Check account balance',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
