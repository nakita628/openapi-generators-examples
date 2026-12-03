import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      response_type: z.literal('code'),
      client_id: z.string(),
      redirect_uri: z.url().exactOptional(),
      state: z.string().exactOptional(),
      scope: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
