import { os } from '@orpc/server'

export const get = os
  .route({ method: 'GET', path: '/', tags: ['Routes'], summary: 'List all top level routes' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
