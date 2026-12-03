import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAuthorize = os
  .route({
    method: 'GET',
    path: '/authorize',
    tags: ['oauth-client'],
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
  })
  .input(
    v.object({
      provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
      scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
      invite_token: v.optional(v.string()),
      redirect_to: v.optional(v.pipe(v.string(), v.url())),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
