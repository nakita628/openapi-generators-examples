import { os } from '@orpc/server'

export const postStatus401 = os
  .route({
    method: 'POST',
    path: '/status/401',
    tags: ['Other'],
    summary: 'Forced invalid authentication',
    description:
      'This endpoint requires an authentication header but making any request to it will forcefully return a 401 status code for invalid auth.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
