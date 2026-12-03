import { os } from '@orpc/server'

export const deleteTokens = os
  .route({
    method: 'DELETE',
    path: '/tokens',
    tags: ['Authentication Extras\\Essentials'],
    summary: 'Revoke the current access token',
    description:
      'This method enables an app to notify the API that it is done with a token and that the token can be discarded.',
    successStatus: 204,
    successDescription: 'The token was revoked.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
