import { os } from '@orpc/server'
import * as z from 'zod'

export const postOauthClientsDelete = os
  .route({
    method: 'POST',
    path: '/oauthClients.delete',
    tags: ['OAuthClients'],
    summary: 'Delete an OAuth client',
    description:
      'Permanently delete an OAuth client and revoke all associated access tokens. This action cannot be undone.',
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
