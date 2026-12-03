import { os } from '@orpc/server'
import * as z from 'zod'

export const getGiftcardproviders = os
  .route({
    method: 'GET',
    path: '/giftcardproviders',
    tags: ['Provider'],
    summary: 'List All GiftCard Providers',
    description: 'Returns a collection of giftcard providers from a store.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGiftcardprovidersGiftCardProviderID = os
  .route({
    method: 'PUT',
    path: '/giftcardproviders/{giftCardProviderID}',
    tags: ['Provider'],
    summary: 'Create/Update GiftCard Provider by ID',
    description: 'Create or update a giftcard provider from a store.',
  })
  .input(z.object({ giftCardProviderID: z.string().default('insert identifier here') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGiftcardprovidersGiftCardProviderID = os
  .route({
    method: 'DELETE',
    path: '/giftcardproviders/{giftCardProviderID}',
    tags: ['Provider'],
    summary: 'Delete GiftCard Provider by ID',
    description: 'Delete a giftcard provider from a store.',
  })
  .input(z.object({ giftCardProviderID: z.string().default('insert identifier here') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardprovidersGiftCardProviderIDGiftcards = os
  .route({
    method: 'POST',
    path: '/giftcardproviders/{giftCardProviderID}/giftcards',
    tags: ['Transaction'],
    summary: 'Create GiftCard in GiftCard Provider',
    description: 'Creates a giftcard in a giftcard provider.',
  })
  .input(z.object({ giftCardProviderID: z.string().default('insert identifier here') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsSearch = os
  .route({
    method: 'POST',
    path: '/giftcardproviders/{giftCardProviderID}/giftcards/_search',
    tags: ['Transaction'],
    summary: 'Get GiftCard from GiftCard Provider',
    description: 'Returns all giftcards from a giftcard provider according to the filters.',
  })
  .input(z.object({ giftCardProviderID: z.string().default('insert example here') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID = os
  .route({
    method: 'GET',
    path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}',
    tags: ['Transaction'],
    summary: 'Get GiftCard from GiftCard Provider by ID',
    description: 'Returns a specific giftcard from a giftcard provider.',
  })
  .input(
    z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions = os
  .route({
    method: 'GET',
    path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    tags: ['Transaction'],
    summary: 'List All GiftCard Transactions',
    description: 'Return all transaction from a giftcard.',
  })
  .input(
    z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions = os
  .route({
    method: 'POST',
    path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions',
    tags: ['Transaction'],
    summary: 'Create GiftCard Transaction',
    description: 'Creates a transaction to a giftcard.',
  })
  .input(
    z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations =
  os
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
      tags: ['Transaction'],
      summary: 'List All GiftCard Cancellation Transactions',
      description: 'Returns a collection of cancellation transactions from a giftcard.',
    })
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations =
  os
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/cancellations',
      tags: ['Transaction'],
      summary: 'Create GiftCard Cancellation Transaction',
      description: 'Creates a cancellation transaction to a giftcard.',
    })
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements =
  os
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
      tags: ['Transaction'],
      summary: 'List All GiftCard Settlement Transactions',
      description: 'Returns a collection of settlement transactions from a giftcard.',
    })
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements =
  os
    .route({
      method: 'POST',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{tId}/settlements',
      tags: ['Transaction'],
      summary: 'Create GiftCard Settlement Transaction',
      description: 'Creates a settlement transaction to a giftcard.',
    })
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID = os
  .route({
    method: 'GET',
    path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}',
    tags: ['Transaction'],
    summary: 'Get GiftCard Transaction by ID',
    description: 'Returns a specific transaction from a giftcard.',
  })
  .input(
    z.object({
      giftCardProviderID: z.string().default('insert identifier here'),
      giftCardID: z.string().default('6'),
      transactionID: z.string().default('b47690'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization =
  os
    .route({
      method: 'GET',
      path: '/giftcardproviders/{giftCardProviderID}/giftcards/{giftCardID}/transactions/{transactionID}/authorization',
      tags: ['Transaction'],
      summary: 'Get GiftCard Authorization Transaction',
      description: 'Returns the transaction authorization info.',
    })
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGiftcardprovidersGiftCardProviderId = os
  .route({
    method: 'GET',
    path: '/giftcardproviders/{giftCardProviderId}',
    tags: ['Provider'],
    summary: 'Get GiftCard Provider by ID',
    description: 'Returns a giftcard provider from a store.',
  })
  .input(z.object({ giftCardProviderId: z.string().default('insert identifier here') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
