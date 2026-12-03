import { os } from '@orpc/server'

export const getNewsfeedsBlog = os
  .route({
    method: 'GET',
    path: '/newsfeeds/blog',
    tags: ['all'],
    successDescription: 'getBlogFeed',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNewsfeedsEngineering = os
  .route({
    method: 'GET',
    path: '/newsfeeds/engineering',
    tags: ['all'],
    successDescription: 'getEngineeringFeed',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
