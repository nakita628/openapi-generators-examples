import { os } from '@orpc/server'
import * as z from 'zod'

export const getIndexPhpAppsOauth2Authorize = os
  .route({
    method: 'GET',
    path: '/index.php/apps/oauth2/authorize',
    tags: ['login_redirector'],
    summary: 'Authorize the user',
    successDescription: 'Client not found',
  })
  .input(
    z.object({
      client_id: z.string(),
      state: z.string(),
      response_type: z.string(),
      redirect_uri: z.string().default('').exactOptional(),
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
    z.object({
      grant_type: z
        .enum(['authorization_code', 'refresh_token'])
        .meta({ description: 'Token type that should be granted' }),
      code: z.string().nullable().meta({ description: 'Code of the flow' }).exactOptional(),
      refresh_token: z.string().nullable().meta({ description: 'Refresh token' }).exactOptional(),
      client_id: z.string().nullable().meta({ description: 'Client ID' }).exactOptional(),
      client_secret: z.string().nullable().meta({ description: 'Client secret' }).exactOptional(),
    }),
  )
  .output(
    z.object({
      access_token: z.string(),
      token_type: z.string(),
      expires_in: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      refresh_token: z.string(),
      user_id: z.string(),
      'x.nc-gss.secondary_url': z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
