import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAppsOauth2Authorize: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        state: v.string(),
        response_type: v.string(),
        redirect_uri: v.optional(v.string(), ''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpAppsOauth2ApiV1Token: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
