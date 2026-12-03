import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const connectRouter = t.router({
  getConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          response_type: Schema.Literals(['code', 'token', 'code_and_token']),
          scope: Schema.String,
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
