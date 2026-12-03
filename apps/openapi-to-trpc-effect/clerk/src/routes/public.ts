import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicInterstitial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          frontendApi: Schema.optionalKey(Schema.String),
          frontend_api: Schema.optionalKey(Schema.String),
          publishable_key: Schema.optionalKey(Schema.String),
          proxy_url: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          sign_in_url: Schema.optionalKey(Schema.String),
          use_domain_for_script: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
