import { os } from '@orpc/server'

export const getPorting = os
  .route({ method: 'GET', path: '/porting', tags: ['porting'], summary: 'List ported numbers' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
