import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PressReleasesListParameters200ResponseSchema } from '../components'

const t = initTRPC.create()

export const pressReleasesRouter = t.router({
  getPressReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          timezone: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          outputsize: Schema.Union([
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
          page: Schema.Union([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PressReleasesListParameters200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
