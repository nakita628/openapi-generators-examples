import { os } from '@orpc/server'

export const getRobotsTxt = os
  .route({
    method: 'GET',
    path: '/robots.txt',
    tags: ['Response formats'],
    summary: 'Returns some robots.txt rules.',
    successDescription: 'Robots file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
