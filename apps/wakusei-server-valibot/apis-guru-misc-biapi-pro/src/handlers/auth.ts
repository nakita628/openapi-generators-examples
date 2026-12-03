import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAuthInit = os
  .route({
    method: 'POST',
    path: '/auth/init',
    tags: ['Authentication'],
    summary: 'Create a new anonymous user',
    description:
      'This endpoint creates a new temporary token related to a new anonymous user.<br><br>It will expire 30 minutes after.<br><br>Note: if you supply client_id and client_secret, or if you call this endpoint with the manage_token, the token will be permanent.<br><br>',
  })
  .output(
    v.object({
      auth_token: v.pipe(v.string(), v.description('new token created for the new anonymous user')),
      expires_in: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('duration in seconds of the token validity'),
        ),
      ),
      type: v.pipe(v.string(), v.description('type of the token')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthJwt = os
  .route({
    method: 'POST',
    path: '/auth/jwt',
    tags: ['Authentication'],
    summary: 'Generate a user jwt token',
    description:
      'This endpoint generates a new jwt token for the user. This token will last the time in minutes given by the config key auth.default_token_expire (permanent if this the parameter expire=False is given)<br><br>',
  })
  .output(
    v.object({
      jwt_token: v.pipe(v.string(), v.description('the jwt token')),
      payload: v.pipe(v.object({}), v.description('the payload contained in the jwt token')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRenew = os
  .route({
    method: 'POST',
    path: '/auth/renew',
    tags: ['Authentication'],
    summary: 'Get a new access token given an user id and client credentials',
  })
  .output(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('the access token transformed from the temporary one'),
      ),
      token_type: v.pipe(v.string(), v.description('the access token type')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthToken = os
  .route({
    method: 'POST',
    path: '/auth/token',
    tags: ['PFM'],
    summary: 'Login to API with credentials',
    description:
      'Request a new user token by giving an username and a password. Or a manage payment token by giving a client<br><br><br><br>',
  })
  .output(
    v.object({
      expires_in: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('duration in seconds of the token validity'),
        ),
      ),
      scope: v.pipe(v.string(), v.description('the token scope')),
      token: v.pipe(v.string(), v.description('the requested token')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthToken = os
  .route({
    method: 'DELETE',
    path: '/auth/token',
    tags: ['Authentication', 'PFM'],
    summary: 'Remove user access',
    description: 'This endpoint removes the token in use.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthTokenAccess = os
  .route({
    method: 'POST',
    path: '/auth/token/access',
    tags: ['Authentication'],
    summary: 'Transform a temporary code to a access_token',
    description:
      'In order to register a new user with the OAuth 2 process, the client has to call this endpoint to request a granted access_token with the received temporary code.<br><br>',
  })
  .output(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('the access token transformed from the temporary one'),
      ),
      token_type: v.pipe(v.string(), v.description('the access token type')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthTokenCode = os
  .route({
    method: 'GET',
    path: '/auth/token/code',
    tags: ['Authentication'],
    summary: 'Generate a user temporary token',
    description:
      "This endpoint generates a new temporary token for the user.<br><br>In case the access_token is used by a trusted device, and you want to let another one (for example a web browser) access to user resources, use this service to create a token which will expire in 30 minutes.<br><br>Additionally, you can also generate a temporary single-use token by specifying 'type=singleAccess' as query parameter. A single-use token can only be used once no matter the endpoint being accessed.<br><br>",
  })
  .output(
    v.object({
      access: v.pipe(
        v.string(),
        v.description('the reusability of a token (standard or single use)'),
      ),
      code: v.pipe(v.string(), v.description('the temporary token')),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('duration in seconds of the token validity'),
      ),
      type: v.pipe(v.object({}), v.description('the token type')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
