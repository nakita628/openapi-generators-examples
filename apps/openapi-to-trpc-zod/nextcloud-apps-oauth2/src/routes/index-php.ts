import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsOauth2Authorize: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        state: z.string(),
        response_type: z.string(),
        redirect_uri: z.string().default('').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpAppsOauth2ApiV1Token: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
