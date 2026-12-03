import { os } from '@orpc/server'

export const getOpenapi = os
  .route({
    method: 'GET',
    path: '//openapi',
    tags: ['all'],
    successDescription: 'The swagger documenting this API in yaml format.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
