import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CallListResponseSchema,
  MessageListResponseSchema,
  QosResponseSchema,
  SearchObjectSchema,
  TransactionSessionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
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
          to: Schema.optionalKey(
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
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[transaction_id]': Schema.optionalKey(Schema.String),
          'filter[src_ip]': Schema.optionalKey(Schema.String),
          'filter[dst_ip]': Schema.optionalKey(Schema.String),
          'filter[protocol]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'filter[method]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CallListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchObjectSchema))
    .output(Schema.toStandardSchemaV1(CallListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsMessages: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsQos: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(QosResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
