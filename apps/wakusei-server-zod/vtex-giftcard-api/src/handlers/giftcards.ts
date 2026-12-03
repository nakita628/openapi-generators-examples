import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ giftCardID: z.string().default('2') }))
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
  .input(z.object({ giftCardID: z.string().default('2') }))
  .output(z.array(Response3Schema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardsGiftCardIDTransactionsTransactionID = os
  .route({
    method: 'GET',
    path: '/giftcards/{giftCardID}/transactions/{transactionID}',
    tags: ['Transaction'],
    summary: 'Get GiftCard Transaction by ID',
  })
  .input(
    z.object({ giftCardID: z.string().default('6'), transactionID: z.string().default('b47690') }),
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
    z.object({ giftCardID: z.string().default('6'), transactionID: z.string().default('b47690') }),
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
    z.object({ giftCardID: z.string().default('6'), transactionID: z.string().default('b47690') }),
  )
  .output(z.array(Response7Schema))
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
    z.object({
      giftCardID: z.string().default('6'),
      transactionID: z.string().default('b476900c'),
      requestId: z.string(),
      value: z.number(),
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
    z.object({ giftCardID: z.string().default('7'), transactionID: z.string().default('b47690') }),
  )
  .output(z.array(Response6Schema))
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
    z.object({
      giftCardID: z.string().default('6'),
      transactionID: z.string().default('b47690'),
      requestId: z.string(),
      value: z.number(),
    }),
  )
  .output(Response6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
