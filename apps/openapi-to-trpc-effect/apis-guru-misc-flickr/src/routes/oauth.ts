import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.String,
          oauth_nonce: Schema.String,
          oauth_timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          oauth_signature_method: Schema.String,
          oauth_version: Schema.String,
          oauth_signature: Schema.String,
          oauth_verifier: Schema.String,
          oauth_token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.String,
          oauth_nonce: Schema.String,
          oauth_timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          oauth_signature_method: Schema.String,
          oauth_version: Schema.String,
          oauth_signature: Schema.String,
          oauth_callback: Schema.String.check(Schema.isPattern(/^http.*$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
