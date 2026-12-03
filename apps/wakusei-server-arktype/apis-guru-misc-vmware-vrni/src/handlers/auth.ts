import { os } from '@orpc/server'
import { TokenSchema, UserCredentialSchema } from '../components'

export const postAuthToken = os
  .route({
    method: 'POST',
    path: '/auth/token',
    tags: ['Authentication'],
    summary: 'Create an auth token',
    description:
      '<html><body> vRealize Network Insight supports token based authentication.Tokens are non-modifiable identifiers returned by the system when the user has successfully authenticated using valid credentials. Token expires after expiry time returned in the response. All API requests must provide the auth token in Authorization header in following format.<br> Authorization &#58; NetworkInsight {token} <br> If a token is invalid or expired, 401-Unauthorized error gets returned in the response of the API request. </body></html>',
    successDescription: 'Success',
  })
  .input(UserCredentialSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthToken = os
  .route({
    method: 'DELETE',
    path: '/auth/token',
    tags: ['Authentication'],
    summary: 'Delete an auth token.',
    description:
      'Deletes the auth token provided in Authorization header.\nDeleting an expired or invalid token will result in 401 Unauthorized error.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
