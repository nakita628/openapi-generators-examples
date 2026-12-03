import { os } from '@orpc/server'

export const getNetworks = os
  .route({
    method: 'GET',
    path: '/networks',
    tags: ['Networks'],
    summary: 'Get networks',
    description: 'Get a list of all TV networks, including the name.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
