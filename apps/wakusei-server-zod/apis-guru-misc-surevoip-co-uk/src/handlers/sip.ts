import { os } from '@orpc/server'

export const getSip = os
  .route({ method: 'GET', path: '/sip', tags: ['sip'], summary: 'List all SIP accounts' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
