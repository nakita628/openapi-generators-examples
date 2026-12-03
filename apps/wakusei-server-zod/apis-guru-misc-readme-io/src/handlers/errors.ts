import { os } from '@orpc/server'

export const getErrors = os
  .route({
    method: 'GET',
    path: '/errors',
    tags: ['Errors'],
    summary: 'Get errors',
    description: 'Returns with all of the error page types for this project',
    successDescription: 'An array of the errors',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
