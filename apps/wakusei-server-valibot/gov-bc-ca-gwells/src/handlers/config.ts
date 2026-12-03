import { os } from '@orpc/server'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['config'],
    description: 'serves general configuration',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
