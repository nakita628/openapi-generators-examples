import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOauthAuthenticationsDelete = os
  .route({
    method: 'POST',
    path: '/oauthAuthentications.delete',
    tags: ['OAuthAuthentications'],
    summary: 'Delete an OAuth authentiation',
    description:
      "Revoke an OAuth authentication, removing the third-party application's access to the user's account.",
  })
  .input(type({ oauthClientId: 'string.uuid', 'scope?': 'string[]' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
