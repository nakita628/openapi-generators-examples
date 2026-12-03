import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string.uuid').describe('Unique identifier for the OAuth client.'),
      'clientId?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
        ),
    }),
  )
  .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
