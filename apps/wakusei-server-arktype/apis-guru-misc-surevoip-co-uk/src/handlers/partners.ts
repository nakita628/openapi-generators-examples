import { os } from '@orpc/server'

export const getPartners = os
  .route({
    method: 'GET',
    path: '/partners',
    tags: ['partners'],
    summary: 'List SureVoIP Partner accounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
