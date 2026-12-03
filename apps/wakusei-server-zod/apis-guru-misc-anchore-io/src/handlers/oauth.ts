import { os } from '@orpc/server'
import { TokenResponseSchema } from '../components'

export const postOauthToken = os
  .route({
    method: 'POST',
    path: '/oauth/token',
    description:
      'Request a jwt token for subsequent operations, this request is authenticated with normal HTTP auth',
    successDescription: 'Resulting JWT token',
  })
  .output(TokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
