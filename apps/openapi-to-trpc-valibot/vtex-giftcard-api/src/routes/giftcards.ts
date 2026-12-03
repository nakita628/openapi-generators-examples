import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(CreateGiftCardRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsSearch: t.procedure
    .input(GetGiftCardusingJSONRequestSchema)
    .output(Response2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardID: t.procedure
    .input(v.object({ giftCardID: v.optional(v.string(), '2') }))
    .output(ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactions: t.procedure
    .input(v.object({ giftCardID: v.optional(v.string(), '2') }))
    .output(v.array(Response3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '7'),
        description: v.optional(v.string(), 'insert test here'),
        operation: v.optional(v.string(), 'Debit'),
        orderInfo: v.optional(OrderInfoSchema),
        redemptionCode: v.optional(v.string(), 'example code'),
        redemptionToken: v.optional(v.string(), 'example code'),
        requestId: v.optional(v.string(), 'B56CB'),
        value: v.optional(v.number(), 800),
      }),
    )
    .output(Response3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    )
    .output(Response5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    )
    .output(Response6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    )
    .output(v.array(Response7Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b476900c'),
        requestId: v.string(),
        value: v.number(),
      }),
    )
    .output(Response6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '7'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    )
    .output(v.array(Response6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
        requestId: v.string(),
        value: v.number(),
      }),
    )
    .output(Response6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
