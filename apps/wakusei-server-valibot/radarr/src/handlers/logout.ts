import { os } from '@orpc/server'

export const getLogout = os
  .route({ method: 'GET', path: '/logout', tags: ['Authentication'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
