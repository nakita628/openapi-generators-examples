import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DirectionEnumSchema,
  MarketEnumSchema,
  MarketMoversResponseBodySchema,
} from '../components'

const t = initTRPC.create()

export const marketMoversRouter = t.router({
  getMarketMoversMarket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          market: MarketEnumSchema,
          direction: Schema.optionalKey(DirectionEnumSchema),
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(50n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30n))),
          country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USA'))),
          price_greater_than: Schema.optionalKey(Schema.String),
          dp: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('5'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketMoversResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
