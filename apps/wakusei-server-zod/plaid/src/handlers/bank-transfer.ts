import { os } from '@orpc/server'
import {
  BankTransferBalanceGetRequestSchema,
  BankTransferBalanceGetResponseSchema,
  BankTransferCancelRequestSchema,
  BankTransferCancelResponseSchema,
  BankTransferCreateRequestSchema,
  BankTransferCreateResponseSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventListResponseSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferEventSyncResponseSchema,
  BankTransferGetRequestSchema,
  BankTransferGetResponseSchema,
  BankTransferListRequestSchema,
  BankTransferListResponseSchema,
  BankTransferMigrateAccountRequestSchema,
  BankTransferMigrateAccountResponseSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepGetResponseSchema,
  BankTransferSweepListRequestSchema,
  BankTransferSweepListResponseSchema,
} from '../components'

export const postBankTransferGet = os
  .route({
    method: 'POST',
    path: '/bank_transfer/get',
    tags: ['plaid'],
    summary: '(Deprecated) Retrieve a bank transfer',
    description:
      'The `/bank_transfer/get` fetches information about the bank transfer corresponding to the given `bank_transfer_id`.',
    deprecated: true,
  })
  .input(BankTransferGetRequestSchema)
  .output(BankTransferGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferCreate = os
  .route({
    method: 'POST',
    path: '/bank_transfer/create',
    tags: ['plaid'],
    summary: '(Deprecated) Create a bank transfer',
    description: 'Use the `/bank_transfer/create` endpoint to initiate a new bank transfer.',
    deprecated: true,
  })
  .input(BankTransferCreateRequestSchema)
  .output(BankTransferCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferList = os
  .route({
    method: 'POST',
    path: '/bank_transfer/list',
    tags: ['plaid'],
    summary: '(Deprecated) List bank transfers',
    description:
      'Use the `/bank_transfer/list` endpoint to see a list of all your bank transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired bank transfers.\n',
    deprecated: true,
  })
  .input(BankTransferListRequestSchema)
  .output(BankTransferListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferCancel = os
  .route({
    method: 'POST',
    path: '/bank_transfer/cancel',
    tags: ['plaid'],
    summary: '(Deprecated) Cancel a bank transfer',
    description:
      'Use the `/bank_transfer/cancel` endpoint to cancel a bank transfer.  A transfer is eligible for cancelation if the `cancellable` property returned by `/bank_transfer/get` is `true`.',
    deprecated: true,
  })
  .input(BankTransferCancelRequestSchema)
  .output(BankTransferCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferEventList = os
  .route({
    method: 'POST',
    path: '/bank_transfer/event/list',
    tags: ['plaid'],
    summary: 'List bank transfer events',
    description:
      'Use the `/bank_transfer/event/list` endpoint to get a list of Plaid-initiated ACH or bank transfer events based on specified filter criteria. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
  })
  .input(BankTransferEventListRequestSchema)
  .output(BankTransferEventListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferEventSync = os
  .route({
    method: 'POST',
    path: '/bank_transfer/event/sync',
    tags: ['plaid'],
    summary: 'Sync bank transfer events',
    description:
      '`/bank_transfer/event/sync` allows you to request up to the next 25 Plaid-initiated bank transfer events that happened after a specific `event_id`. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
  })
  .input(BankTransferEventSyncRequestSchema)
  .output(BankTransferEventSyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferSweepGet = os
  .route({
    method: 'POST',
    path: '/bank_transfer/sweep/get',
    tags: ['plaid'],
    summary: '(Deprecated) Retrieve a sweep',
    description:
      'The `/bank_transfer/sweep/get` endpoint fetches information about the sweep corresponding to the given `sweep_id`.',
    deprecated: true,
  })
  .input(BankTransferSweepGetRequestSchema)
  .output(BankTransferSweepGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferSweepList = os
  .route({
    method: 'POST',
    path: '/bank_transfer/sweep/list',
    tags: ['plaid'],
    summary: '(Deprecated) List sweeps',
    description:
      'The `/bank_transfer/sweep/list` endpoint fetches information about the sweeps matching the given filters.',
    deprecated: true,
  })
  .input(BankTransferSweepListRequestSchema)
  .output(BankTransferSweepListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferBalanceGet = os
  .route({
    method: 'POST',
    path: '/bank_transfer/balance/get',
    tags: ['plaid'],
    summary: '(Deprecated) Get balance of your Bank Transfer account',
    description:
      'Use the `/bank_transfer/balance/get` endpoint to see the available balance in your bank transfer account. Debit transfers increase this balance once their status is posted. Credit transfers decrease this balance when they are created.\n\nThe transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.\n\nNote that this endpoint can only be used with FBO accounts, when using Bank Transfers in the Full Service configuration. It cannot be used on your own account when using Bank Transfers in the BTS Platform configuration.',
    deprecated: true,
  })
  .input(BankTransferBalanceGetRequestSchema)
  .output(BankTransferBalanceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankTransferMigrateAccount = os
  .route({
    method: 'POST',
    path: '/bank_transfer/migrate_account',
    tags: ['plaid'],
    summary: '(Deprecated) Migrate account into Bank Transfers',
    description:
      'As an alternative to adding Items via Link, you can also use the `/bank_transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Bank Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/bank_transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager.',
    deprecated: true,
  })
  .input(BankTransferMigrateAccountRequestSchema)
  .output(BankTransferMigrateAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
