import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetGiftCardusingJSONRequestSchema,
  OrderInfoSchema,
  Response2Schema,
  Response3Schema,
  Response5Schema,
  Response6Schema,
  Response7Schema,
  ResponseSchema,
} from '../components'

export const postGiftcards = os
  .route({
    method: 'POST',
    path: '/giftcards',
    tags: ['Gift Card'],
    summary: 'Create GiftCard',
    description: 'Creates a GiftCard for a specific user',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardsSearch = os
  .route({
    method: 'POST',
    path: '/giftcards/_search',
    tags: ['Gift Card'],
    summary: 'Get GiftCard using JSON',
    description: 'Returns the giftcards based on the cart data.',
  })
  .input(GetGiftCardusingJSONRequestSchema)
  .output(Response2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardID = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}',
    tags: ['Gift Card'],
    summary: 'Get GiftCard by ID',
    description: 'Returns associated data for a specified giftcardId.',
  })
  .input(v.object({ giftCardID: v.optional(v.string(), '2') }))
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardIDTransactions = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}/transactions',
    tags: ['Transaction'],
    summary: 'Get GiftCard Transactions',
    description: 'Returns all transaction of a giftcard.',
  })
  .input(v.object({ giftCardID: v.optional(v.string(), '2') }))
  .output(v.array(Response3Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardsGiftCardIDTransactions = os
  .route({
    method: 'POST',
    path: '/giftcards/{giftCardID}/transactions',
    tags: ['Transaction'],
    summary: 'Create GiftCard Transaction',
    description: 'Register a new giftcard transaction and authorize the item reservation.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardIDTransactionsTransactionID = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}',
    tags: ['Transaction'],
    summary: 'Get GiftCard Transaction by ID',
  })
  .input(
    v.object({
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b47690'),
    }),
  )
  .output(Response5Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
    tags: ['Transaction'],
    summary: 'Get Transaction Authorizations',
    description: 'Returns the giftcard transaction authorizations.',
  })
  .input(
    v.object({
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b47690'),
    }),
  )
  .output(Response6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardIDTransactionsTransactionIDCancellations = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    tags: ['Transaction'],
    summary: 'Get Transaction Cancellations',
    description: 'Returns the giftcard transaction cancellations.',
  })
  .input(
    v.object({
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b47690'),
    }),
  )
  .output(v.array(Response7Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardsGiftCardIDTransactionsTransactionIDCancellations = os
  .route({
    method: 'POST',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
    tags: ['Transaction'],
    summary: 'Cancel GiftCard Transaction',
    description:
      'Creates a cancellation in the transaction. Cancel a item reservation or create a refund.',
  })
  .input(
    v.object({
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b476900c'),
      requestId: v.string(),
      value: v.number(),
    }),
  )
  .output(Response6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardIDTransactionsTransactionIDSettlements = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    tags: ['Transaction'],
    summary: 'Get Transaction Settlements',
    description: 'Returns the giftcard transaction settlements.',
  })
  .input(
    v.object({
      giftCardID: v.optional(v.string(), '7'),
      transactionID: v.optional(v.string(), 'b47690'),
    }),
  )
  .output(v.array(Response6Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardsGiftCardIDTransactionsTransactionIDSettlements = os
  .route({
    method: 'POST',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
    tags: ['Transaction'],
    summary: 'Settle GiftCard Transaction',
    description: 'Creates a giftcard transaction settlement.',
  })
  .input(
    v.object({
      giftCardID: v.optional(v.string(), '6'),
      transactionID: v.optional(v.string(), 'b47690'),
      requestId: v.string(),
      value: v.number(),
    }),
  )
  .output(Response6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
