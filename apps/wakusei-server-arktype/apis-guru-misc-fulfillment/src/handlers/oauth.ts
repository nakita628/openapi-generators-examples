import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOauthAccessToken = os
  .route({
    method: 'POST',
    path: '/oauth/access_token',
    tags: ['Auth'],
    summary: 'Generate an Access Token',
    description:
      'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
    successDescription: 'Authorized',
  })
  .input(
    type(
      type(
        type({ password: type('string').describe(''), username: type('string').describe('') }),
      ).and(
        type({
          client_id: type('string').describe('Id and secret provided by FDC'),
          client_secret: 'string',
          grant_type: type("'password' | 'refresh_token'").describe(
            "Indicates how you're authenticating your request",
          ),
          scope: type("'oms'").describe('Currently limited to Order Management System'),
        }),
      ),
    ).or(
      type(
        type({
          refresh_token: type('string').describe(
            'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
          ),
        }),
      ).and(Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1),
    ),
  )
  .output(
    type({
      'access_token?': 'string',
      'expires_in?': 'number.integer',
      'refresh_token?': 'string',
      'token_type?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
