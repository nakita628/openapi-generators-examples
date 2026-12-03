import { os } from '@orpc/server'
import * as z from 'zod'

export const postOauthAuthenticationsDelete = os
  .route({
    method: 'POST',
    path: '/oauthAuthentications.delete',
    tags: ['OAuthAuthentications'],
    summary: 'Delete an OAuth authentiation',
    description:
      "Revoke an OAuth authentication, removing the third-party application's access to the user's account.",
  })
  .input(z.object({ oauthClientId: z.uuid(), scope: z.array(z.string()).exactOptional() }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
