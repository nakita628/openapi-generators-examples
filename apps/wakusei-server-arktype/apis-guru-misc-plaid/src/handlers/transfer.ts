import { os } from '@orpc/server'
import {
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferEventListRequestSchema,
  TransferEventListResponseSchema,
  TransferEventSyncRequestSchema,
  TransferEventSyncResponseSchema,
  TransferGetRequestSchema,
  TransferGetResponseSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentCreateResponseSchema,
  TransferIntentGetRequestSchema,
  TransferIntentGetResponseSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferQuestionnaireCreateResponseSchema,
  TransferRecurringCancelRequestSchema,
  TransferRecurringCancelResponseSchema,
  TransferRecurringCreateRequestSchema,
  TransferRecurringCreateResponseSchema,
  TransferRecurringGetRequestSchema,
  TransferRecurringGetResponseSchema,
  TransferRecurringListRequestSchema,
  TransferRecurringListResponseSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCancelResponseSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundCreateResponseSchema,
  TransferRefundGetRequestSchema,
  TransferRefundGetResponseSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentListResponseSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferRepaymentReturnListResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
} from '../components'

export const postTransferAuthorizationCreate = os
  .route({
    method: 'POST',
    path: '/transfer/authorization/create',
    tags: ['plaid'],
    summary: 'Create a transfer authorization',
    description:
      "Use the `/transfer/authorization/create` endpoint to determine transfer failure risk.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with null rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To approve a transfer with the rationale code `ITEM_LOGIN_REQUIRED`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n`device.ip_address`, `device.user_agent` are required fields.\n\nFor [Guarantee](https://www.plaid.com/docs//transfer/guarantee/), the following fields are required : `idempotency_key`, `user.phone_number` (optional if `email_address` provided), `user.email_address` (optional if `phone_number` provided), `device.ip_address`, `device.user_agent`, and `user_present`.",
  })
  .input(TransferAuthorizationCreateRequestSchema)
  .output(TransferAuthorizationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferCancel = os
  .route({
    method: 'POST',
    path: '/transfer/cancel',
    tags: ['plaid'],
    summary: 'Cancel a transfer',
    description:
      'Use the `/transfer/cancel` endpoint to cancel a transfer.  A transfer is eligible for cancellation if the `cancellable` property returned by `/transfer/get` is `true`.',
  })
  .input(TransferCancelRequestSchema)
  .output(TransferCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferCapabilitiesGet = os
  .route({
    method: 'POST',
    path: '/transfer/capabilities/get',
    tags: ['plaid'],
    summary: 'Get RTP eligibility information of a transfer',
    description:
      'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of a transfer.',
  })
  .input(TransferCapabilitiesGetRequestSchema)
  .output(TransferCapabilitiesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferCreate = os
  .route({
    method: 'POST',
    path: '/transfer/create',
    tags: ['plaid'],
    summary: 'Create a transfer',
    description: 'Use the `/transfer/create` endpoint to initiate a new transfer.',
  })
  .input(TransferCreateRequestSchema)
  .output(TransferCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferEventList = os
  .route({
    method: 'POST',
    path: '/transfer/event/list',
    tags: ['plaid'],
    summary: 'List transfer events',
    description:
      'Use the `/transfer/event/list` endpoint to get a list of transfer events based on specified filter criteria.',
  })
  .input(TransferEventListRequestSchema)
  .output(TransferEventListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferEventSync = os
  .route({
    method: 'POST',
    path: '/transfer/event/sync',
    tags: ['plaid'],
    summary: 'Sync transfer events',
    description:
      '`/transfer/event/sync` allows you to request up to the next 25 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://www.plaid.com/docs/auth/coverage/microdeposit-events/).',
  })
  .input(TransferEventSyncRequestSchema)
  .output(TransferEventSyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferGet = os
  .route({
    method: 'POST',
    path: '/transfer/get',
    tags: ['plaid'],
    summary: 'Retrieve a transfer',
    description:
      'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id`.',
  })
  .input(TransferGetRequestSchema)
  .output(TransferGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferIntentCreate = os
  .route({
    method: 'POST',
    path: '/transfer/intent/create',
    tags: ['plaid'],
    summary: 'Create a transfer intent object to invoke the Transfer UI',
    description:
      'Use the `/transfer/intent/create` endpoint to generate a transfer intent object and invoke the Transfer UI.',
  })
  .input(TransferIntentCreateRequestSchema)
  .output(TransferIntentCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferIntentGet = os
  .route({
    method: 'POST',
    path: '/transfer/intent/get',
    tags: ['plaid'],
    summary: 'Retrieve more information about a transfer intent',
    description:
      'Use the `/transfer/intent/get` endpoint to retrieve more information about a transfer intent.',
  })
  .input(TransferIntentGetRequestSchema)
  .output(TransferIntentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferList = os
  .route({
    method: 'POST',
    path: '/transfer/list',
    tags: ['plaid'],
    summary: 'List transfers',
    description:
      'Use the `/transfer/list` endpoint to see a list of all your transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired transfers.\n',
  })
  .input(TransferListRequestSchema)
  .output(TransferListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferMigrateAccount = os
  .route({
    method: 'POST',
    path: '/transfer/migrate_account',
    tags: ['plaid'],
    summary: 'Migrate account into Transfers',
    description:
      'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager.',
  })
  .input(TransferMigrateAccountRequestSchema)
  .output(TransferMigrateAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferOriginatorCreate = os
  .route({
    method: 'POST',
    path: '/transfer/originator/create',
    tags: ['plaid'],
    summary: 'Create a new originator',
    description:
      'Use the `/transfer/originator/create` endpoint to create a new originator and return an `originator_client_id`.',
  })
  .input(TransferOriginatorCreateRequestSchema)
  .output(TransferOriginatorCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferOriginatorGet = os
  .route({
    method: 'POST',
    path: '/transfer/originator/get',
    tags: ['plaid'],
    summary: "Get status of an originator's onboarding",
    description:
      "The `/transfer/originator/get` endpoint gets status updates for an originator's onboarding process. This information is also available via the Transfer page on the Plaid dashboard.",
  })
  .input(TransferOriginatorGetRequestSchema)
  .output(TransferOriginatorGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferOriginatorList = os
  .route({
    method: 'POST',
    path: '/transfer/originator/list',
    tags: ['plaid'],
    summary: "Get status of all originators' onboarding",
    description:
      "The `/transfer/originator/list` endpoint gets status updates for all of your originators' onboarding. This information is also available via the Plaid dashboard.",
  })
  .input(TransferOriginatorListRequestSchema)
  .output(TransferOriginatorListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferQuestionnaireCreate = os
  .route({
    method: 'POST',
    path: '/transfer/questionnaire/create',
    tags: ['plaid'],
    summary: 'Generate a Plaid-hosted onboarding UI URL.',
    description:
      'The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid’s terms for ACH money movement.',
  })
  .input(TransferQuestionnaireCreateRequestSchema)
  .output(TransferQuestionnaireCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRecurringCancel = os
  .route({
    method: 'POST',
    path: '/transfer/recurring/cancel',
    tags: ['plaid'],
    summary: 'Cancel a recurring transfer.',
    description:
      "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  Scheduled transfer that hasn't been submitted to bank will be cancelled.",
  })
  .input(TransferRecurringCancelRequestSchema)
  .output(TransferRecurringCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRecurringCreate = os
  .route({
    method: 'POST',
    path: '/transfer/recurring/create',
    tags: ['plaid'],
    summary: 'Create a recurring transfer',
    description:
      'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer.',
  })
  .input(TransferRecurringCreateRequestSchema)
  .output(TransferRecurringCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRecurringGet = os
  .route({
    method: 'POST',
    path: '/transfer/recurring/get',
    tags: ['plaid'],
    summary: 'Retrieve a recurring transfer',
    description:
      'The `/transfer/recurring/get` fetches information about the recurring transfer corresponding to the given `recurring_transfer_id`.',
  })
  .input(TransferRecurringGetRequestSchema)
  .output(TransferRecurringGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRecurringList = os
  .route({
    method: 'POST',
    path: '/transfer/recurring/list',
    tags: ['plaid'],
    summary: 'List recurring transfers',
    description:
      'Use the `/transfer/recurring/list` endpoint to see a list of all your recurring transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired recurring transfers.\n',
  })
  .input(TransferRecurringListRequestSchema)
  .output(TransferRecurringListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRefundCancel = os
  .route({
    method: 'POST',
    path: '/transfer/refund/cancel',
    tags: ['plaid'],
    summary: 'Cancel a refund',
    description:
      'Use the `/transfer/refund/cancel` endpoint to cancel a refund.  A refund is eligible for cancellation if it has not yet been submitted to the payment network.',
  })
  .input(TransferRefundCancelRequestSchema)
  .output(TransferRefundCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRefundCreate = os
  .route({
    method: 'POST',
    path: '/transfer/refund/create',
    tags: ['plaid'],
    summary: 'Create a refund',
    description:
      "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nProcessing of the refund will not occur until at least 3 business days following the transfer's settlement date, plus any hold/settlement delays. This 3-day window helps better protect your business from regular ACH returns. Consumer initiated returns (unauthorized returns) could still happen for about 60 days from the settlement date. If the original transfer is canceled, returned or failed, all pending refunds will automatically be canceled. Processed refunds cannot be revoked.",
  })
  .input(TransferRefundCreateRequestSchema)
  .output(TransferRefundCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRefundGet = os
  .route({
    method: 'POST',
    path: '/transfer/refund/get',
    tags: ['plaid'],
    summary: 'Retrieve a refund',
    description:
      'The `/transfer/refund/get` endpoint fetches information about the refund corresponding to the given `refund_id`.',
  })
  .input(TransferRefundGetRequestSchema)
  .output(TransferRefundGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRepaymentList = os
  .route({
    method: 'POST',
    path: '/transfer/repayment/list',
    tags: ['plaid'],
    summary: 'Lists historical repayments',
    description:
      'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_time`.',
  })
  .input(TransferRepaymentListRequestSchema)
  .output(TransferRepaymentListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRepaymentReturnList = os
  .route({
    method: 'POST',
    path: '/transfer/repayment/return/list',
    tags: ['plaid'],
    summary: 'List the returns included in a repayment',
    description:
      'The `/transfer/repayment/return/list` endpoint retrieves the set of returns that were batched together into the specified repayment. The sum of amounts of returns retrieved by this request equals the amount of the repayment.',
  })
  .input(TransferRepaymentReturnListRequestSchema)
  .output(TransferRepaymentReturnListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferSweepGet = os
  .route({
    method: 'POST',
    path: '/transfer/sweep/get',
    tags: ['plaid'],
    summary: 'Retrieve a sweep',
    description:
      'The `/transfer/sweep/get` endpoint fetches a sweep corresponding to the given `sweep_id`.',
  })
  .input(TransferSweepGetRequestSchema)
  .output(TransferSweepGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferSweepList = os
  .route({
    method: 'POST',
    path: '/transfer/sweep/list',
    tags: ['plaid'],
    summary: 'List sweeps',
    description: 'The `/transfer/sweep/list` endpoint fetches sweeps matching the given filters.',
  })
  .input(TransferSweepListRequestSchema)
  .output(TransferSweepListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
