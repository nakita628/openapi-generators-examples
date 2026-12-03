import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { EndpointEnumSchema, GetLastChanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const lastChangeRouter = t.router({
  getLastChangeEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: EndpointEnumSchema,
          start_date: Schema.optionalKey(Schema.String),
          symbol: Schema.optionalKey(Schema.String),
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(30n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLastChanges200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
