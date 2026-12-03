import { os } from '@orpc/server'

export const getContentratings = os
  .route({
    method: 'GET',
    path: '/contentratings',
    tags: ['Videos\\Content Ratings'],
    summary: 'Get all content ratings',
    successDescription: 'The content ratings were returned.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
