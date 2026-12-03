import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateGiftCardRequestSchema,
  GetGiftCardusingJSONRequestSchema,
  OrderInfoSchema,
  Response2Schema,
  Response3Schema,
  Response5Schema,
  Response6Schema,
  Response7Schema,
  ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const giftcardsRouter = t.router({
  postGiftcards: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGiftCardRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(GetGiftCardusingJSONRequestSchema))
    .output(Schema.toStandardSchemaV1(Response2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Response3Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('7'))),
          description: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert test here')),
          ),
          operation: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Debit'))),
          orderInfo: Schema.optionalKey(OrderInfoSchema),
          redemptionCode: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('example code')),
          ),
          redemptionToken: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('example code')),
          ),
          requestId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('B56CB'))),
          value: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(800))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Response3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Response5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Response6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Response7Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b476900c'))),
          requestId: Schema.String,
          value: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Response6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('7'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Response6Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
          requestId: Schema.String,
          value: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Response6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
