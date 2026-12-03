import { os } from '@orpc/server'

export const getTutorial = os
  .route({
    method: 'GET',
    path: '/tutorial',
    tags: ['Tutorial\\Essentials'],
    summary: 'Get started with the Vimeo API',
    description:
      'This method, in conjunction with our [Getting Started](https://developer.vimeo.com/api/guides/start) guide, can\nhelp you learn how to use the Vimeo API.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
