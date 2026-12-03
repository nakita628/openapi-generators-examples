import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Dataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.optionalKey(Schema.String),
          dataset_id: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.optionalKey(Schema.Number),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Question: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.optionalKey(Schema.Number),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
