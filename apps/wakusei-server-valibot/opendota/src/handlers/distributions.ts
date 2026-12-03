import { os } from '@orpc/server'

export const getDistributions = os
  .route({
    method: 'GET',
    path: '/distributions',
    tags: ['distributions'],
    summary: 'GET /distributions',
    description: 'Distributions of MMR data by bracket and country',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
