import { os } from '@orpc/server'
import * as v from 'valibot'

export const postOauthAuthenticationsDelete = os
  .route({
    method: 'POST',
    path: '/oauthAuthentications.delete',
    tags: ['OAuthAuthentications'],
    summary: 'Delete an OAuth authentiation',
    description:
      "Revoke an OAuth authentication, removing the third-party application's access to the user's account.",
  })
  .input(
    v.object({
      oauthClientId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scope: v.optional(v.array(v.string())),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
