import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3AccountsIcanTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.Union([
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
            .annotate({ description: 'The ican of the account to retrieve' }),
          limit: Schema.optionalKey(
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
              )
              .annotate({
                description: 'The number of records to return. Defaults to 10 - max is 200.',
              }),
          ),
          dateRangeFrom: Schema.optionalKey(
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
              )
              .annotate({
                description: 'A millisecond epoch time specifying the date range start date.',
              }),
          ),
          dateRangeTo: Schema.optionalKey(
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
              )
              .annotate({
                description: 'A millisecond epoch time specifying the date range end date.',
              }),
          ),
          startAfter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          links: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                rel: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The relationship of this link to the current object - self, next, prev page.',
                    jsonSchemaExamples: ['self'],
                  }),
                ),
                href: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The URL of the linked page',
                    jsonSchemaExamples: [
                      'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                    ],
                  }),
                ),
              }),
            ),
          ),
          content: Schema.optionalKey(Schema.Array(TransactionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
