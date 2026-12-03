import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }).exactOptional(),
      clientId: z
        .string()
        .max(1024)
        .meta({
          description:
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          examples: ['2bquf8avrpdv31par42a'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: OAuthClientSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
