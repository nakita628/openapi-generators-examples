import { os } from '@orpc/server'

export const postAuthOauthToken = os
  .route({
    method: 'POST',
    path: '/auth/oauth/token',
    tags: ['auth'],
    summary: 'Send client credentials and get an access token.',
    successDescription: 'Success: Everything worked as expected.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
