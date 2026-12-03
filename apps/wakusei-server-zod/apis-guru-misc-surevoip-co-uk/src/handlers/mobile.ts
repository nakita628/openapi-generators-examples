import { os } from '@orpc/server'

export const getMobile = os
  .route({ method: 'GET', path: '/mobile', tags: ['mobile'], summary: 'List mobile accounts' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
