import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GetEarliestTimestamp200ResponseSchema, IntervalEnumSchema } from '../components'

const t = initTRPC.create()

export const earliestTimestampRouter = t.router({
  getEarliestTimestamp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          interval: IntervalEnumSchema,
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Exchange'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEarliestTimestamp200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
