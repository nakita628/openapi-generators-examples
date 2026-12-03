import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const timestagsRouter = t.router({
  getTimestags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          filter: Schema.optionalKey(Schema.Literals(['Des', 'Geo', 'Org', 'Per'])),
          max: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
