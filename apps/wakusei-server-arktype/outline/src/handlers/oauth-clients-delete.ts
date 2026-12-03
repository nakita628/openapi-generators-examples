import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOauthClientsDelete = os
  .route({
    method: 'POST',
    path: '/oauthClients.delete',
    tags: ['OAuthClients'],
    summary: 'Delete an OAuth client',
    description:
      'Permanently delete an OAuth client and revoke all associated access tokens. This action cannot be undone.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
