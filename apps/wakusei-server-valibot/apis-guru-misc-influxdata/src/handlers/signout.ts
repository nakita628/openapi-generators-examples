import { os } from '@orpc/server'

export const postSignout = os
  .route({
    method: 'POST',
    path: '/signout',
    summary: 'Expire the current session',
    successStatus: 204,
    successDescription: 'Session successfully expired',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
