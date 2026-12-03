import { os } from '@orpc/server'
import { AccessTokenSchema } from '../components'

export const postOauth2Token = os
  .route({
    method: 'POST',
    path: '/oauth2/token',
    tags: ['Authorization'],
    summary: 'Request access token',
    description:
      'Request an Access Token using either a client-side obtained OAuth 2.0\nauthorization code or a server-side JWT assertion.\n\nAn Access Token is a string that enables Box to verify that a\nrequest belongs to an authorized session. In the normal order of\noperations you will begin by requesting authentication from the\n[authorize](https://developer.box.com/reference/get-authorize) endpoint and Box will send you an\nauthorization code.\n\nYou will then send this code to this endpoint to exchange it for\nan Access Token. The returned Access Token can then be used to to make\nBox API calls.',
    successDescription:
      'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
  })
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2TokenRefresh = os
  .route({
    method: 'POST',
    path: '/oauth2/token#refresh',
    tags: ['Authorization'],
    summary: 'Refresh access token',
    description: 'Refresh an Access Token using its client ID, secret, and refresh token.',
    successDescription:
      'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
  })
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2Revoke = os
  .route({
    method: 'POST',
    path: '/oauth2/revoke',
    tags: ['Authorization'],
    summary: 'Revoke access token',
    description:
      'Revoke an active Access Token, effectively logging a user out\nthat has been previously authenticated.',
    successDescription: 'Returns an empty response when the token was successfully revoked.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
