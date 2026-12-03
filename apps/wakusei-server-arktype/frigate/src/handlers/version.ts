import { os } from '@orpc/server'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['App'],
    summary: 'Version',
    description: '**Access:** Public — no authentication required.',
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
