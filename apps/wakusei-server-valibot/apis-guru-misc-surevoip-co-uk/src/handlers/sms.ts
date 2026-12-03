import { os } from '@orpc/server'

export const getSms = os
  .route({ method: 'GET', path: '/sms', tags: ['sms'], summary: 'List SMS' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
