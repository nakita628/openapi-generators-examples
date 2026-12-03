import { os } from '@orpc/server'

export const getCache = os
  .route({
    method: 'GET',
    path: '/cache',
    summary: 'Load a file with caching headers',
    description:
      'Making this request without these parameters should make an uncached request. When you provide `if-modified-since` or `if-none-match` you should return a `304 Not Modified`.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
