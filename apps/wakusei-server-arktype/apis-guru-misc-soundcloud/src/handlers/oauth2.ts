import { os } from '@orpc/server'

export const postOauth2Token = os
  .route({
    method: 'POST',
    path: '/oauth2/token',
    tags: ['oauth'],
    summary:
      'This endpoint accepts POST requests and is used to provision access tokens once a user has authorized your application.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
