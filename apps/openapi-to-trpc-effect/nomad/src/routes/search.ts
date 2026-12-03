import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { FuzzySearchResponseSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          AllowStale: Schema.optionalKey(Schema.Boolean),
          AuthToken: Schema.optionalKey(Schema.String),
          Context: Schema.optionalKey(Schema.String),
          Filter: Schema.optionalKey(Schema.String),
          Headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Namespace: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          PerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Prefix: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          Reverse: Schema.optionalKey(Schema.Boolean),
          WaitIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          ),
          WaitTime: Schema.optionalKey(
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchFuzzy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          wait: Schema.optionalKey(Schema.String),
          stale: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next_token: Schema.optionalKey(Schema.String),
          AllowStale: Schema.optionalKey(Schema.Boolean),
          AuthToken: Schema.optionalKey(Schema.String),
          Context: Schema.optionalKey(Schema.String),
          Filter: Schema.optionalKey(Schema.String),
          Headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Namespace: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          PerPage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Prefix: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          Reverse: Schema.optionalKey(Schema.Boolean),
          Text: Schema.optionalKey(Schema.String),
          WaitIndex: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ),
          ),
          WaitTime: Schema.optionalKey(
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FuzzySearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
