import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAuthorize = os
  .route({
    method: 'GET',
    path: '/authorize',
    tags: ['Authorization'],
    summary: 'Authorize user',
    description:
      "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
    successDescription: 'Does not return any data, but rather should be used in the browser.',
  })
  .input(
    v.object({
      response_type: v.literal('code'),
      client_id: v.string(),
      redirect_uri: v.optional(v.pipe(v.string(), v.url())),
      state: v.optional(v.string()),
      scope: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
