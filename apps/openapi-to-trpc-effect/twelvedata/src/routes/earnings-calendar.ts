import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { FormatEnumSchema, GetEarningsCalendar200ResponseSchema } from '../components'

const t = initTRPC.create()

export const earningsCalendarRouter = t.router({
  getEarningsCalendar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(FormatEnumSchema),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(';'))),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          dp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(2n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEarningsCalendar200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
