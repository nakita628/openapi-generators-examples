import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  )
  .output(
    z.object({
      data: OAuthClientSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
