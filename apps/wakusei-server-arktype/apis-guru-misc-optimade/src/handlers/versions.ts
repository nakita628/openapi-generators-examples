import { os } from '@orpc/server'

export const getVersions = os
  .route({
    method: 'GET',
    path: '/versions',
    tags: ['Versions'],
    summary: 'Get Versions',
    description: 'Respond with the text/csv representation for the served versions.',
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
