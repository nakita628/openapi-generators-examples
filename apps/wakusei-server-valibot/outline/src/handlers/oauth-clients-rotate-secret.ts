import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the OAuth client.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
