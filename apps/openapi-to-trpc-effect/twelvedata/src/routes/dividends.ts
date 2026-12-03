import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GetDividends200ResponseSchema, RangeEnumSchema } from '../components'

const t = initTRPC.create()

export const dividendsRouter = t.router({
  getDividends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          range: Schema.optionalKey(RangeEnumSchema),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          adjust: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDividends200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
