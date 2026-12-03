import { os } from '@orpc/server'
import * as z from 'zod'

export const postKeysKeyNameRequestToken = os
  .route({
    method: 'POST',
    path: '/keys/{keyName}/requestToken',
    tags: ['Authentication'],
    summary: 'Request an access token',
    description:
      'This is the means by which clients obtain access tokens to use the service. You can see how to construct an Ably TokenRequest in the [Ably TokenRequest spec](https://www.ably.io/documentation/rest-api/token-request-spec) documentation, although we recommend you use an Ably SDK rather to create a TokenRequest, as the construction of a TokenRequest is complex. The resulting token response object contains the token properties as defined in Ably TokenRequest spec. Authentication is not required if using a Signed TokenRequest.',
    successStatus: 201,
  })
  .input(
    z.object({
      keyName: z.string(),
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
