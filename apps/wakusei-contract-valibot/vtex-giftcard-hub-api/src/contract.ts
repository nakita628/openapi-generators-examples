import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getGiftcardproviders: oc.route({
    method: 'GET',
    path: '/giftcardproviders',
    tags: ['Provider'],
    summary: 'List All GiftCard Providers',
    description: 'Returns a collection of giftcard providers from a store.',
  }),
  putGiftcardprovidersGiftCardProviderID: oc
    .route({
      method: 'PUT',
      path: '/giftcardproviders/{giftCardProviderID}',
      tags: ['Provider'],
      summary: 'Create/Update GiftCard Provider by ID',
      description: 'Create or update a giftcard provider from a store.',
    })
    .input(v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') })),
  deleteGiftcardprovidersGiftCardProviderID: oc
    .route({
      method: 'DELETE',
      path: '/giftcardproviders/{giftCardProviderID}',
      tags: ['Provider'],
      summary: 'Delete GiftCard Provider by ID',
      description: 'Delete a giftcard provider from a store.',
    })
    .input(v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') })),
  postGiftcardprovidersGiftCardProviderIDGiftcards: oc
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards',
      tags: ['Transaction'],
      summary: 'Create GiftCard in GiftCard Provider',
      description: 'Creates a giftcard in a giftcard provider.',
    })
    .input(v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') })),
  postGiftcardprovidersGiftCardProviderIDGiftcardsSearch: oc
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/_search',
      tags: ['Transaction'],
      summary: 'Get GiftCard from GiftCard Provider',
      description: 'Returns all giftcards from a giftcard provider according to the filters.',
    })
    .input(v.object({ giftCardProviderID: v.optional(v.string(), 'insert example here') })),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID: oc
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}',
      tags: ['Transaction'],
      summary: 'Get GiftCard from GiftCard Provider by ID',
      description: 'Returns a specific giftcard from a giftcard provider.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    ),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: oc
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
      tags: ['Transaction'],
      summary: 'List All GiftCard Transactions',
      description: 'Return all transaction from a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    ),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: oc
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
      tags: ['Transaction'],
      summary: 'Create GiftCard Transaction',
      description: 'Creates a transaction to a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    ),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations: oc
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
      tags: ['Transaction'],
      summary: 'List All GiftCard Cancellation Transactions',
      description: 'Returns a collection of cancellation transactions from a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations: oc
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
      tags: ['Transaction'],
      summary: 'Create GiftCard Cancellation Transaction',
      description: 'Creates a cancellation transaction to a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: oc
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
      tags: ['Transaction'],
      summary: 'List All GiftCard Settlement Transactions',
      description: 'Returns a collection of settlement transactions from a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: oc
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
      tags: ['Transaction'],
      summary: 'Create GiftCard Settlement Transaction',
      description: 'Creates a settlement transaction to a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    ),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID: oc
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}',
      tags: ['Transaction'],
      summary: 'Get GiftCard Transaction by ID',
      description: 'Returns a specific transaction from a giftcard.',
    })
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization:
    oc
      .route({
        method: 'GET',
        path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
        tags: ['Transaction'],
        summary: 'Get GiftCard Authorization Transaction',
        description: 'Returns the transaction authorization info.',
      })
      .input(
        v.object({
          giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
          giftCardID: v.optional(v.string(), '6'),
          transactionID: v.optional(v.string(), 'b47690'),
        }),
      ),
  getGiftcardprovidersGiftCardProviderId: oc
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderId}',
      tags: ['Provider'],
      summary: 'Get GiftCard Provider by ID',
      description: 'Returns a giftcard provider from a store.',
    })
    .input(v.object({ giftCardProviderId: v.optional(v.string(), 'insert identifier here') })),
}
