import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InferenceCostSetRangeResponseSchema, InferenceCostSetResponseSchema } from '../components'

const t = initTRPC.create()

export const inferenceCostRouter = t.router({
  getInferenceCostTotal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          costBasis: Schema.Literals(['allocation', 'usage']).pipe(
            Schema.withDecodingDefault(Effect.succeed('allocation')),
          ),
          aggregate: Schema.optionalKey(Schema.String),
          accumulate: Schema.optionalKey(Schema.Literals(['hour', 'day', 'week', 'month'])),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceCostSetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceCostTimeseries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          accumulate: Schema.Literals(['hour', 'day', 'week', 'month']),
          costBasis: Schema.Literals(['allocation', 'usage']).pipe(
            Schema.withDecodingDefault(Effect.succeed('allocation')),
          ),
          aggregate: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InferenceCostSetRangeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
