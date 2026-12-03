import { os } from '@orpc/server'
import { type } from 'arktype'
import { OAuthClientSchema, PolicySchema } from '../components'

export const postOauthClientsRotateSecret = os
  .route({
    method: 'POST',
    path: '/oauthClients.rotate_secret',
    tags: ['OAuthClients'],
    summary: 'Rotate the secret for an OAuth client',
    description:
      'Generate a new client secret for an OAuth client. The old secret will be invalidated immediately, so ensure your application is updated to use the new secret.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }))
  .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
