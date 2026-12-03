import { os } from '@orpc/server'

export const getMetadata = os
  .route({
    method: 'GET',
    path: '/metadata',
    tags: ['metadata'],
    summary: 'GET /metadata',
    description: 'Site metadata',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
