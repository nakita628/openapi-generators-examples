import { os } from '@orpc/server'

export const getFeaturesConfig = os
  .route({
    method: 'GET',
    path: '/features/config',
    tags: ['config'],
    summary: 'Get features configuration',
    successDescription: 'Get features configuration',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
