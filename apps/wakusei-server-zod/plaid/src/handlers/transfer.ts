import { os } from '@orpc/server'
import {
  TransferAuthorizationCancelRequestSchema,
  TransferAuthorizationCancelResponseSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferBalanceGetRequestSchema,
  TransferBalanceGetResponseSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferConfigurationGetRequestSchema,
  TransferConfigurationGetResponseSchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferDiligenceDocumentUploadRequestSchema,
  TransferDiligenceDocumentUploadResponseSchema,
  TransferDiligenceSubmitRequestSchema,
  TransferDiligenceSubmitResponseSchema,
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
  TransferLedgerDepositRequestSchema,
  TransferLedgerDepositResponseSchema,
  TransferLedgerDistributeRequestSchema,
  TransferLedgerDistributeResponseSchema,
  TransferLedgerEventListRequestSchema,
  TransferLedgerEventListResponseSchema,
  TransferLedgerGetRequestSchema,
  TransferLedgerGetResponseSchema,
  TransferLedgerWithdrawRequestSchema,
  TransferLedgerWithdrawResponseSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMetricsGetRequestSchema,
  TransferMetricsGetResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorFundingAccountCreateRequestSchema,
  TransferOriginatorFundingAccountCreateResponseSchema,
  TransferOriginatorFundingAccountUpdateRequestSchema,
  TransferOriginatorFundingAccountUpdateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferPlatformOriginatorCreateRequestSchema,
  TransferPlatformOriginatorCreateResponseSchema,
  TransferPlatformPersonCreateRequestSchema,
  TransferPlatformPersonCreateResponseSchema,
  TransferPlatformRequirementSubmitRequestSchema,
  TransferPlatformRequirementSubmitResponseSchema,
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
  TransferReturnRecoverRequestSchema,
  TransferReturnRecoverResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
} from '../components'

export const postTransferGet = os
  .route({
    method: 'POST',
    path: '/transfer/get',
    tags: ['plaid'],
    summary: 'Retrieve a transfer',
    description:
      'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id` or `authorization_id`. One of `transfer_id` or `authorization_id` must be populated but not both.',
  })
  .input(TransferGetRequestSchema)
  .output(TransferGetResponseSchema)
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

export const postTransferAuthorizationCreate = os
  .route({
    method: 'POST',
    path: '/transfer/authorization/create',
    tags: ['plaid'],
    summary: 'Create a transfer authorization',
    description:
      "Use the `/transfer/authorization/create` endpoint to authorize a transfer. This endpoint must be called prior to calling `/transfer/create`. The transfer authorization will expire if not used after one hour. (You can contact your account manager to change the default authorization lifetime.)\n\nThere are four possible outcomes to calling this endpoint:\n\n  - If the `authorization.decision` in the response is `declined`, the proposed transfer has failed the risk check and you cannot proceed with the transfer.\n\n  - If the `authorization.decision` is `user_action_required`, additional user input is needed, usually to fix a broken bank connection, before Plaid can properly assess the risk. You need to launch Link in update mode to complete the required user action. When calling `/link/token/create` to get a new Link token, instead of providing `access_token` in the request, you should set [`transfer.authorization_id`](https://plaid.com/docs/api/link/#link-token-create-request-transfer-authorization-id) as the `authorization.id`. After the Link flow is completed, you may re-attempt the authorization.\n\n  - If the `authorization.decision` is `approved`, and the `authorization.decision_rationale.code` is `null`, the transfer has passed the risk check and you can proceed to call `/transfer/create`.\n\n  - If the `authorization.decision` is `approved` and the `authorization.decision_rationale.code` is non-`null`, the risk check could not be run: you may proceed with the transfer, but should perform your own risk evaluation. For more details, see the response schema.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with `null` rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same-Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To get an authorization decision of `user_action_required`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.",
  })
  .input(TransferAuthorizationCreateRequestSchema)
  .output(TransferAuthorizationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferAuthorizationCancel = os
  .route({
    method: 'POST',
    path: '/transfer/authorization/cancel',
    tags: ['plaid'],
    summary: 'Cancel a transfer authorization',
    description:
      'Use the `/transfer/authorization/cancel` endpoint to cancel a transfer authorization. A transfer authorization is eligible for cancellation if it has not yet been used to create a transfer.',
  })
  .input(TransferAuthorizationCancelRequestSchema)
  .output(TransferAuthorizationCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferBalanceGet = os
  .route({
    method: 'POST',
    path: '/transfer/balance/get',
    tags: ['plaid'],
    summary: '(Deprecated) Retrieve a balance held with Plaid',
    description:
      '(Deprecated) Use the `/transfer/ledger/get` endpoint to view a balance held with Plaid.',
    deprecated: true,
  })
  .input(TransferBalanceGetRequestSchema)
  .output(TransferBalanceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferCapabilitiesGet = os
  .route({
    method: 'POST',
    path: '/transfer/capabilities/get',
    tags: ['plaid'],
    summary: 'Get RTP eligibility information of a transfer',
    description:
      'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of an account to be used with Transfer. This endpoint works on all Transfer-capable Items, including those created by `/transfer/migrate_account`.',
  })
  .input(TransferCapabilitiesGetRequestSchema)
  .output(TransferCapabilitiesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferConfigurationGet = os
  .route({
    method: 'POST',
    path: '/transfer/configuration/get',
    tags: ['plaid'],
    summary: 'Get transfer product configuration',
    description:
      'Use the `/transfer/configuration/get` endpoint to view your transfer product configurations.',
  })
  .input(TransferConfigurationGetRequestSchema)
  .output(TransferConfigurationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferLedgerGet = os
  .route({
    method: 'POST',
    path: '/transfer/ledger/get',
    tags: ['plaid'],
    summary: 'Retrieve Plaid Ledger balance',
    description:
      'Use the `/transfer/ledger/get` endpoint to view a balance on the ledger held with Plaid.',
  })
  .input(TransferLedgerGetRequestSchema)
  .output(TransferLedgerGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferLedgerDistribute = os
  .route({
    method: 'POST',
    path: '/transfer/ledger/distribute',
    tags: ['plaid'],
    summary: 'Move available balance between ledgers',
    description:
      "Use the `/transfer/ledger/distribute` endpoint to move available balance between ledgers, if you have multiple. If you're a platform, you can move funds between one of your ledgers and one of your customer's ledgers.",
  })
  .input(TransferLedgerDistributeRequestSchema)
  .output(TransferLedgerDistributeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferLedgerDeposit = os
  .route({
    method: 'POST',
    path: '/transfer/ledger/deposit',
    tags: ['plaid'],
    summary: 'Deposit funds into a Plaid Ledger balance',
    description: 'Use the `/transfer/ledger/deposit` endpoint to deposit funds into Plaid Ledger.',
  })
  .input(TransferLedgerDepositRequestSchema)
  .output(TransferLedgerDepositResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferLedgerWithdraw = os
  .route({
    method: 'POST',
    path: '/transfer/ledger/withdraw',
    tags: ['plaid'],
    summary: 'Withdraw funds from a Plaid Ledger balance',
    description:
      'Use the `/transfer/ledger/withdraw` endpoint to withdraw funds from a Plaid Ledger balance.',
  })
  .input(TransferLedgerWithdrawRequestSchema)
  .output(TransferLedgerWithdrawResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferOriginatorFundingAccountUpdate = os
  .route({
    method: 'POST',
    path: '/transfer/originator/funding_account/update',
    tags: ['plaid'],
    summary: 'Update the funding account associated with the originator',
    description:
      'Use the `/transfer/originator/funding_account/update` endpoint to update the funding account associated with the originator.',
  })
  .input(TransferOriginatorFundingAccountUpdateRequestSchema)
  .output(TransferOriginatorFundingAccountUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferOriginatorFundingAccountCreate = os
  .route({
    method: 'POST',
    path: '/transfer/originator/funding_account/create',
    tags: ['plaid'],
    summary: 'Create a new funding account for an originator',
    description:
      'Use the `/transfer/originator/funding_account/create` endpoint to create a new funding account for the originator.',
  })
  .input(TransferOriginatorFundingAccountCreateRequestSchema)
  .output(TransferOriginatorFundingAccountCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferMetricsGet = os
  .route({
    method: 'POST',
    path: '/transfer/metrics/get',
    tags: ['plaid'],
    summary: 'Get transfer product usage metrics',
    description:
      'Use the `/transfer/metrics/get` endpoint to view your transfer product usage metrics.\n\nIn the Sandbox environment, this endpoint returns static placeholder values rather than metrics computed from your Sandbox transfer activity.',
  })
  .input(TransferMetricsGetRequestSchema)
  .output(TransferMetricsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferCreate = os
  .route({
    method: 'POST',
    path: '/transfer/create',
    tags: ['plaid'],
    summary: 'Create a transfer',
    description:
      'Use the `/transfer/create` endpoint to initiate a new transfer. This endpoint is retryable and idempotent; if a transfer with the provided `authorization_id` has already been created, it will return the transfer details without creating a new transfer. A transfer may still be created if a 500 error is returned; to detect this scenario, use [Transfer events](https://plaid.com/docs/transfer/reconciling-transfers/).',
  })
  .input(TransferCreateRequestSchema)
  .output(TransferCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferRecurringCreate = os
  .route({
    method: 'POST',
    path: '/transfer/recurring/create',
    tags: ['plaid'],
    summary: 'Create a recurring transfer',
    description:
      'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer. This capability is not currently supported for Transfer UI or Transfer for Platforms (beta) customers.',
  })
  .input(TransferRecurringCreateRequestSchema)
  .output(TransferRecurringCreateResponseSchema)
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

export const postTransferRecurringCancel = os
  .route({
    method: 'POST',
    path: '/transfer/recurring/cancel',
    tags: ['plaid'],
    summary: 'Cancel a recurring transfer.',
    description:
      "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  A scheduled transfer that hasn't been submitted to the bank will be cancelled.",
  })
  .input(TransferRecurringCancelRequestSchema)
  .output(TransferRecurringCancelResponseSchema)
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

export const postTransferLedgerEventList = os
  .route({
    method: 'POST',
    path: '/transfer/ledger/event/list',
    tags: ['plaid'],
    summary: 'List transfer ledger events',
    description:
      'Use the `/transfer/ledger/event/list` endpoint to get a list of ledger events for a specific ledger based on specified filter criteria.',
  })
  .input(TransferLedgerEventListRequestSchema)
  .output(TransferLedgerEventListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferEventSync = os
  .route({
    method: 'POST',
    path: '/transfer/event/sync',
    tags: ['plaid'],
    summary: 'Sync transfer events',
    description:
      '`/transfer/event/sync` allows you to request up to the next 500 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events.',
  })
  .input(TransferEventSyncRequestSchema)
  .output(TransferEventSyncResponseSchema)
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

export const postTransferMigrateAccount = os
  .route({
    method: 'POST',
    path: '/transfer/migrate_account',
    tags: ['plaid'],
    summary: 'Migrate account into Transfers',
    description:
      'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate previously-verified account and routing numbers to Plaid Items. This endpoint is also required when adding an Item for use with wire transfers; if you intend to create wire transfers on this account, you must provide `wire_routing_number`. Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager or [support](https://dashboard.plaid.com/support).',
  })
  .input(TransferMigrateAccountRequestSchema)
  .output(TransferMigrateAccountResponseSchema)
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

export const postTransferRepaymentList = os
  .route({
    method: 'POST',
    path: '/transfer/repayment/list',
    tags: ['plaid'],
    summary: 'Lists historical repayments',
    description:
      'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_date`.',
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

export const postTransferPlatformRequirementSubmit = os
  .route({
    method: 'POST',
    path: '/transfer/platform/requirement/submit',
    tags: ['plaid'],
    summary: 'Submit additional onboarding information on behalf of an originator',
    description:
      'Use the `/transfer/platform/requirement/submit` endpoint to submit additional onboarding information that is needed by Plaid to approve or decline the originator. See [Requirement type schema documentation](https://docs.google.com/document/d/1NEQkTD0sVK50iAQi6xHigrexDUxZ4QxXqSEfV_FFTiU/) for a list of requirement types and possible values.',
  })
  .input(TransferPlatformRequirementSubmitRequestSchema)
  .output(TransferPlatformRequirementSubmitResponseSchema)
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

export const postTransferQuestionnaireCreate = os
  .route({
    method: 'POST',
    path: '/transfer/questionnaire/create',
    tags: ['plaid'],
    summary: 'Generate a Plaid-hosted onboarding UI URL.',
    description:
      "The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid's terms for ACH money movement.",
  })
  .input(TransferQuestionnaireCreateRequestSchema)
  .output(TransferQuestionnaireCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferDiligenceSubmit = os
  .route({
    method: 'POST',
    path: '/transfer/diligence/submit',
    tags: ['plaid'],
    summary: 'Submit transfer diligence on behalf of the originator',
    description:
      'Use the `/transfer/diligence/submit` endpoint to submit transfer diligence on behalf of the originator (i.e., the end customer).',
  })
  .input(TransferDiligenceSubmitRequestSchema)
  .output(TransferDiligenceSubmitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferDiligenceDocumentUpload = os
  .route({
    method: 'POST',
    path: '/transfer/diligence/document/upload',
    tags: ['plaid'],
    summary: 'Upload transfer diligence document on behalf of the originator',
    description:
      "Third-party sender customers can use the `/transfer/diligence/document/upload` endpoint to upload a document on behalf of their end customer (i.e. originator) to Plaid. You'll need to send a request of type `multipart/form-data`.\nYou must provide the `client_id` in the `PLAID-CLIENT-ID` header and `secret` in the `PLAID-SECRET` header.",
  })
  .input(TransferDiligenceDocumentUploadRequestSchema)
  .output(TransferDiligenceDocumentUploadResponseSchema)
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

export const postTransferRefundCreate = os
  .route({
    method: 'POST',
    path: '/transfer/refund/create',
    tags: ['plaid'],
    summary: 'Create a refund',
    description:
      "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nRefunds come out of the available balance of the ledger used for the original debit transfer. If there are not enough funds in the available balance to cover the refund amount, the refund will be rejected. Plaid does not impose a hold time before a refund can be created; you do not need to wait for the original transfer to settle.\n\nA refund can still be issued even if the Item's `access_token` is no longer valid (e.g. if the user revoked OAuth consent or the Item was deleted via `/item/remove`), as long as the account and routing number pair used to make the original transaction is still valid. A refund cannot be issued if the Item has an [invalidated TAN](https://plaid.com/docs/auth/#tokenized-account-numbers), which can occur at Chase or PNC.",
  })
  .input(TransferRefundCreateRequestSchema)
  .output(TransferRefundCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferReturnRecover = os
  .route({
    method: 'POST',
    path: '/transfer/return/recover',
    tags: ['plaid'],
    summary: 'Report a return recovery',
    description:
      'Use the `/transfer/return/recover` endpoint to notify Plaid that you have recovered some or all of the loss on a returned guaranteed transfer.\n\nRecovery can be reported in full or in parts; the sum of recovered amounts across calls cannot exceed the guaranteed amount of the original transfer.',
  })
  .input(TransferReturnRecoverRequestSchema)
  .output(TransferReturnRecoverResponseSchema)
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

export const postTransferPlatformOriginatorCreate = os
  .route({
    method: 'POST',
    path: '/transfer/platform/originator/create',
    tags: ['plaid'],
    summary: 'Create an originator for Transfer for Platforms customers',
    description:
      "Use the `/transfer/platform/originator/create` endpoint to submit information about the originator you are onboarding, including the originator's agreement to the required legal terms.",
  })
  .input(TransferPlatformOriginatorCreateRequestSchema)
  .output(TransferPlatformOriginatorCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransferPlatformPersonCreate = os
  .route({
    method: 'POST',
    path: '/transfer/platform/person/create',
    tags: ['plaid'],
    summary: 'Create a person associated with an originator',
    description:
      'Use the `/transfer/platform/person/create` endpoint to create a person associated with an originator (e.g. beneficial owner or control person) and optionally submit personal identification information for them.',
  })
  .input(TransferPlatformPersonCreateRequestSchema)
  .output(TransferPlatformPersonCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
