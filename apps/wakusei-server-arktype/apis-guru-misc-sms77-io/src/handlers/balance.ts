import { os } from '@orpc/server'

export const getBalance = os
  .route({ method: 'GET', path: '/balance', tags: ['balance'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
