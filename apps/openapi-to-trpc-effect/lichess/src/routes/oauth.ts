import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response_type: Schema.Literal('code'),
          client_id: Schema.String,
          redirect_uri: Schema.String,
          code_challenge_method: Schema.Literal('S256'),
          code_challenge: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
