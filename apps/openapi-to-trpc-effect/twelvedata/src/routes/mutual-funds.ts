import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FormatEnumSchema,
  GetMutualFundsFamily200ResponseSchema,
  GetMutualFundsList200ResponseSchema,
  GetMutualFundsType200ResponseSchema,
  GetMutualFundsWorld200ResponseSchema,
  GetMutualFundsWorldComposition200ResponseSchema,
  GetMutualFundsWorldPerformance200ResponseSchema,
  GetMutualFundsWorldPurchaseInfo200ResponseSchema,
  GetMutualFundsWorldRatings200ResponseSchema,
  GetMutualFundsWorldRisk200ResponseSchema,
  GetMutualFundsWorldSummary200ResponseSchema,
  GetMutualFundsWorldSustainability200ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mutualFundsRouter = t.router({
  getMutualFundsFamily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fund_family: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsFamily200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          cik: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          fund_family: Schema.optionalKey(Schema.String),
          fund_type: Schema.optionalKey(Schema.String),
          performance_rating: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          risk_rating: Schema.optionalKey(
            Schema.Union([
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
              ),
          ),
          format: Schema.optionalKey(FormatEnumSchema),
          delimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(';'))),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsList200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fund_type: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsType200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorld: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorld200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldComposition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldComposition200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldPerformance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldPerformance200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldPurchaseInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldPurchaseInfo200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldRatings200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldRisk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldRisk200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldSummary200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMutualFundsWorldSustainability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.optionalKey(Schema.String),
          figi: Schema.optionalKey(Schema.String),
          isin: Schema.optionalKey(Schema.String),
          cusip: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(5n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMutualFundsWorldSustainability200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
