import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const featureRouter = t.router({
  getFeature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('netflix-monthly'))),
          date: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2018-09-15')),
          ),
          start: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2018-09-15')),
          ),
          end: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2018-10-15')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFeatureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
