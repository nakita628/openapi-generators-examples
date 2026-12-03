import { os } from '@orpc/server'
import * as v from 'valibot'
import { OAuthClientSchema, PolicySchema } from '../components'

export const postOauthClientsInfo = os
  .route({
    method: 'POST',
    path: '/oauthClients.info',
    tags: ['OAuthClients'],
    summary: 'Retrieve an OAuth client',
    description:
      'To retrieve information about an OAuth client you must pass either an `id` or a `clientId`.',
  })
  .input(
    v.partial(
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
        clientId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          ),
          v.metadata({ examples: ['2bquf8avrpdv31par42a'] }),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
