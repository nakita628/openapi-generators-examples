import { os } from '@orpc/server'

export const getAnything = os
  .route({ method: 'GET', path: '/anything' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
