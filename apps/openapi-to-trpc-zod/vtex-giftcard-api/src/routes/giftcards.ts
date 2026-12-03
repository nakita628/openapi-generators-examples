import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ giftCardID: z.string().default('2') }))
    .output(ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactions: t.procedure
    .input(z.object({ giftCardID: z.string().default('2') }))
    .output(z.array(Response3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('7'),
        description: z.string().default('insert test here'),
        operation: z.string().default('Debit'),
        orderInfo: OrderInfoSchema.exactOptional(),
        redemptionCode: z.string().default('example code'),
        redemptionToken: z.string().default('example code'),
        requestId: z.string().default('B56CB'),
        value: z.number().default(800),
      }),
    )
    .output(Response3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    )
    .output(Response5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    )
    .output(Response6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    )
    .output(z.array(Response7Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b476900c'),
        requestId: z.string(),
        value: z.number(),
      }),
    )
    .output(Response6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('7'),
        transactionID: z.string().default('b47690'),
      }),
    )
    .output(z.array(Response6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      z.object({
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
        requestId: z.string(),
        value: z.number(),
      }),
    )
    .output(Response6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
