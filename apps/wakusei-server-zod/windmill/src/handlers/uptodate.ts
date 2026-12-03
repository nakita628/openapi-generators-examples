import { os } from '@orpc/server'

export const getUptodate = os
  .route({
    method: 'GET',
    path: '/uptodate',
    tags: ['settings'],
    summary: 'is backend up to date',
    successDescription: 'is backend up to date',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
