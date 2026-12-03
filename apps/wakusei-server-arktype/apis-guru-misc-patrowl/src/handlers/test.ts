import { os } from '@orpc/server'

export const getTest = os
  .route({
    method: 'GET',
    path: '/test',
    tags: ['patrowl-engine'],
    summary: 'Test page',
    description: 'Return test page',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
