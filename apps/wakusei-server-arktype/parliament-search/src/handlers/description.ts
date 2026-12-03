import { os } from '@orpc/server'

export const getDescription = os
  .route({
    method: 'GET',
    path: '/description',
    tags: ['Description'],
    summary: 'OpenSearch description document',
    successDescription: 'Open Search Description',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
