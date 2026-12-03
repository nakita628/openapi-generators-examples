import { os } from '@orpc/server'

export const getConfiguration = os
  .route({
    method: 'GET',
    path: '/configuration',
    tags: ['config'],
    summary: 'Configuration Resource',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
