import { os } from '@orpc/server'

export const getLoggedout = os
  .route({ method: 'GET', path: '/loggedout', tags: ['StaticResource'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
