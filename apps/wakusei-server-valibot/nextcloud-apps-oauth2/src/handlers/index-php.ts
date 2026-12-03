import { os } from '@orpc/server'
import * as v from 'valibot'

export const getIndexPhpAppsOauth2Authorize = os
  .route({
    method: 'GET',
    path: '/index.php/apps/oauth2/authorize',
    tags: ['login_redirector'],
    summary: 'Authorize the user',
    successDescription: 'Client not found',
  })
  .input(
    v.object({
      client_id: v.string(),
      state: v.string(),
      response_type: v.string(),
      redirect_uri: v.optional(v.optional(v.string(), '')),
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
    v.object({
      grant_type: v.pipe(
        v.picklist(['authorization_code', 'refresh_token']),
        v.description('Token type that should be granted'),
      ),
      code: v.optional(v.pipe(v.nullable(v.string()), v.description('Code of the flow'))),
      refresh_token: v.optional(v.pipe(v.nullable(v.string()), v.description('Refresh token'))),
      client_id: v.optional(v.pipe(v.nullable(v.string()), v.description('Client ID'))),
      client_secret: v.optional(v.pipe(v.nullable(v.string()), v.description('Client secret'))),
    }),
  )
  .output(
    v.object({
      access_token: v.string(),
      token_type: v.string(),
      expires_in: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      refresh_token: v.string(),
      user_id: v.string(),
      'x.nc-gss.secondary_url': v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
