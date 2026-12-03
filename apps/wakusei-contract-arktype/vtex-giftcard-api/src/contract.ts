import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  GetGiftCardusingJSONRequestSchema,
  OrderInfoSchema,
  Response2Schema,
  Response3Schema,
  Response5Schema,
  Response6Schema,
  Response7Schema,
  ResponseSchema,
} from './components'

export const contract = {
  postGiftcards: oc
    .route({
      method: 'POST',
      path: '/giftcards',
      tags: ['Gift Card'],
      summary: 'Create GiftCard',
      description: 'Creates a GiftCard for a specific user',
    })
    .output(ResponseSchema),
  postGiftcardsSearch: oc
    .route({
      method: 'POST',
      path: '/giftcards/_search',
      tags: ['Gift Card'],
      summary: 'Get GiftCard using JSON',
      description: 'Returns the giftcards based on the cart data.',
    })
    .input(GetGiftCardusingJSONRequestSchema)
    .output(Response2Schema),
  getGiftcardsGiftCardID: oc
    .route({
      method: 'GET',
      path: '/giftcards/{giftCardID}',
      tags: ['Gift Card'],
      summary: 'Get GiftCard by ID',
      description: 'Returns associated data for a specified giftcardId.',
    })
    .input(type({ giftCardID: type('string') }))
    .output(ResponseSchema),
  getGiftcardsGiftCardIDTransactions: oc
    .route({
      method: 'GET',
      path: '/giftcards/{giftCardID}/transactions',
      tags: ['Transaction'],
      summary: 'Get GiftCard Transactions',
      description: 'Returns all transaction of a giftcard.',
    })
    .input(type({ giftCardID: type('string') }))
    .output(type(Response3Schema).array()),
  postGiftcardsGiftCardIDTransactions: oc
    .route({
      method: 'POST',
      path: '/giftcards/{giftCardID}/transactions',
      tags: ['Transaction'],
      summary: 'Create GiftCard Transaction',
      description: 'Register a new giftcard transaction and authorize the item reservation.',
    })
    .input(
      type({
        giftCardID: type('string'),
        description: type('string'),
        operation: type('string'),
        'orderInfo?': OrderInfoSchema,
        redemptionCode: type('string'),
        redemptionToken: type('string'),
        requestId: type('string'),
        value: type('number'),
      }),
    )
    .output(Response3Schema),
  getGiftcardsGiftCardIDTransactionsTransactionID: oc
    .route({
      method: 'GET',
      path: '/giftcards/{giftCardID}/transactions/{transactionID}',
      tags: ['Transaction'],
      summary: 'Get GiftCard Transaction by ID',
    })
    .input(type({ giftCardID: type('string'), transactionID: type('string') }))
    .output(Response5Schema),
  getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization: oc
    .route({
      method: 'GET',
      path: '/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
      tags: ['Transaction'],
      summary: 'Get Transaction Authorizations',
      description: 'Returns the giftcard transaction authorizations.',
    })
    .input(type({ giftCardID: type('string'), transactionID: type('string') }))
    .output(Response6Schema),
  getGiftcardsGiftCardIDTransactionsTransactionIDCancellations: oc
    .route({
      method: 'GET',
      path: '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
      tags: ['Transaction'],
      summary: 'Get Transaction Cancellations',
      description: 'Returns the giftcard transaction cancellations.',
    })
    .input(type({ giftCardID: type('string'), transactionID: type('string') }))
    .output(type(Response7Schema).array()),
  postGiftcardsGiftCardIDTransactionsTransactionIDCancellations: oc
    .route({
      method: 'POST',
      path: '/giftcards/{giftCardID}/transactions/{transactionID}/cancellations',
      tags: ['Transaction'],
      summary: 'Cancel GiftCard Transaction',
      description:
        'Creates a cancellation in the transaction. Cancel a item reservation or create a refund.',
    })
    .input(
      type({
        giftCardID: type('string'),
        transactionID: type('string'),
        requestId: type('string'),
        value: type('number'),
      }),
    )
    .output(Response6Schema),
  getGiftcardsGiftCardIDTransactionsTransactionIDSettlements: oc
    .route({
      method: 'GET',
      path: '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
      tags: ['Transaction'],
      summary: 'Get Transaction Settlements',
      description: 'Returns the giftcard transaction settlements.',
    })
    .input(type({ giftCardID: type('string'), transactionID: type('string') }))
    .output(type(Response6Schema).array()),
  postGiftcardsGiftCardIDTransactionsTransactionIDSettlements: oc
    .route({
      method: 'POST',
      path: '/giftcards/{giftCardID}/transactions/{transactionID}/settlements',
      tags: ['Transaction'],
      summary: 'Settle GiftCard Transaction',
      description: 'Creates a giftcard transaction settlement.',
    })
    .input(
      type({
        giftCardID: type('string'),
        transactionID: type('string'),
        requestId: type('string'),
        value: type('number'),
      }),
    )
    .output(Response6Schema),
}
