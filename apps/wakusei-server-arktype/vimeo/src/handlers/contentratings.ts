import { os } from '@orpc/server'

export const getContentratings = os
  .route({
    method: 'GET',
    path: '/contentratings',
    tags: ['Videos\\Content ratings'],
    summary: 'Get all content ratings',
    description: 'This method returns all available content ratings.',
    successDescription: 'The content ratings were returned.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
