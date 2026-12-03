import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIndexPhpAppsOauth2Authorize = os
  .route({
    method: 'GET',
    path: '/index.php/apps/oauth2/authorize',
    tags: ['login_redirector'],
    summary: 'Authorize the user',
    successDescription: 'Client not found',
  })
  .input(
    type({
      client_id: type('string'),
      state: type('string'),
      response_type: type('string'),
      'redirect_uri?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpAppsOauth2ApiV1Token = os
  .route({
    method: 'POST',
    path: '/index.php/apps/oauth2/api/v1/token',
    tags: ['oauth_api'],
    summary: 'Get a token',
    successDescription: 'Token returned',
  })
  .input(
    type({
      grant_type: type("'authorization_code' | 'refresh_token'").describe(
        'Token type that should be granted',
      ),
      'code?': type('string | null').describe('Code of the flow'),
      'refresh_token?': type('string | null').describe('Refresh token'),
      'client_id?': type('string | null').describe('Client ID'),
      'client_secret?': type('string | null').describe('Client secret'),
    }),
  )
  .output(
    type({
      access_token: 'string',
      token_type: 'string',
      expires_in: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      refresh_token: 'string',
      user_id: 'string',
      'x.nc-gss.secondary_url?': 'string | null',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
