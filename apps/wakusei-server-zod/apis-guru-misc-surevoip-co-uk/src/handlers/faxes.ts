import { os } from '@orpc/server'

export const getFaxes = os
  .route({ method: 'GET', path: '/faxes', tags: ['faxes'], summary: 'List global ongoing faxes' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
