import { os } from '@orpc/server'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['translate'],
    summary: 'Retrieve list of supported languages',
    successDescription: 'List of languages',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
