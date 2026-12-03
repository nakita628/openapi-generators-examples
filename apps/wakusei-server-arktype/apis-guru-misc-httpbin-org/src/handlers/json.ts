import { os } from '@orpc/server'

export const getJson = os
  .route({
    method: 'GET',
    path: '/json',
    tags: ['Response formats'],
    summary: 'Returns a simple JSON document.',
    successDescription: 'An JSON document.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
