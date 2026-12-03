import { os } from '@orpc/server'

export const getEeLicense = os
  .route({
    method: 'GET',
    path: '/ee_license',
    tags: ['settings'],
    summary: 'get license id',
    successDescription: 'get license id (empty if not ee)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
