import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggestV1Type: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['entity', 'category', 'publisher', 'dataset', 'question']),
          query: Schema.String,
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          variable_id: Schema.optionalKey(Schema.String),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
