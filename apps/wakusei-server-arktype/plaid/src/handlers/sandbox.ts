import { os } from '@orpc/server'
import {
  SandboxBankIncomeFireWebhookRequestSchema,
  SandboxBankIncomeFireWebhookResponseSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxCraCashflowUpdatesUpdateRequestSchema,
  SandboxCraCashflowUpdatesUpdateResponseSchema,
  SandboxCraServicingSimulateRequestSchema,
  SandboxCraServicingSimulateResponseSchema,
  SandboxFdxConsentSeedRequestSchema,
  SandboxFdxConsentSeedResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxItemApplicationSeedRequestSchema,
  SandboxItemApplicationSeedResponseSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxItemFireWebhookResponseSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxItemResetLoginResponseSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxItemSetVerificationStatusResponseSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxOauthSelectAccountsResponseSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxPaymentProfileResetLoginResponseSchema,
  SandboxPaymentSimulateRequestSchema,
  SandboxPaymentSimulateResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransactionsCreateRequestSchema,
  SandboxTransactionsCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferLedgerDepositSimulateRequestSchema,
  SandboxTransferLedgerDepositSimulateResponseSchema,
  SandboxTransferLedgerSimulateAvailableRequestSchema,
  SandboxTransferLedgerSimulateAvailableResponseSchema,
  SandboxTransferLedgerWithdrawSimulateRequestSchema,
  SandboxTransferLedgerWithdrawSimulateResponseSchema,
  SandboxTransferRefundSimulateRequestSchema,
  SandboxTransferRefundSimulateResponseSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferSimulateResponseSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferSweepSimulateResponseSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockAdvanceResponseSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockCreateResponseSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockGetResponseSchema,
  SandboxTransferTestClockListRequestSchema,
  SandboxTransferTestClockListResponseSchema,
  SandboxUserFireWebhookRequestSchema,
  SandboxUserFireWebhookResponseSchema,
  SandboxUserResetLoginRequestSchema,
  SandboxUserResetLoginResponseSchema,
} from '../components'

export const postSandboxTransactionsCreate = os
  .route({
    method: 'POST',
    path: '/sandbox/transactions/create',
    tags: ['plaid'],
    summary: 'Create sandbox transactions',
    description:
      "Use the `/sandbox/transactions/create` endpoint to create new transactions for an existing Item. This endpoint can be used to add up to 10 transactions to any Item at a time.\n\nThis endpoint can be used with any Item created in the Sandbox environment. Added transactions persist across subsequent calls to `/transactions/get` and `/transactions/sync`.\n\nEach transaction is added to the account named by its `account_id`. When `account_id` is omitted, the transaction is added to the Item's checking account, or, for a custom Sandbox user, to the first depository account listed in its `override_accounts`, or its first account if it has no depository account.",
  })
  .input(SandboxTransactionsCreateRequestSchema)
  .output(SandboxTransactionsCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxProcessorTokenCreate = os
  .route({
    method: 'POST',
    path: '/sandbox/processor_token/create',
    tags: ['plaid'],
    summary: 'Create a test Item and processor token',
    description:
      'Use the `/sandbox/processor_token/create` endpoint to create a valid `processor_token` for an arbitrary institution ID and test credentials. The created `processor_token` corresponds to a new Sandbox Item. You can then use this `processor_token` with the `/processor/` API endpoints in Sandbox. You can also use `/sandbox/processor_token/create` with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data.',
  })
  .input(SandboxProcessorTokenCreateRequestSchema)
  .output(SandboxProcessorTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxPublicTokenCreate = os
  .route({
    method: 'POST',
    path: '/sandbox/public_token/create',
    tags: ['plaid'],
    summary: 'Create a test Item',
    description:
      "Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data, or with Plaid's [pre-populated Sandbox test accounts](https://plaid.com/docs/sandbox/test-credentials/).",
    successDescription: 'success',
  })
  .input(SandboxPublicTokenCreateRequestSchema)
  .output(SandboxPublicTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/item/fire_webhook',
    tags: ['plaid'],
    summary: 'Fire a test webhook',
    description:
      "The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:\n\n`DEFAULT_UPDATE`: Webhook to be fired for a given Sandbox Item simulating a default update event for the respective product as specified with the `webhook_type` in the request body. Valid Sandbox `DEFAULT_UPDATE` webhook types include: `AUTH`, `IDENTITY`, `TRANSACTIONS`, `INVESTMENTS_TRANSACTIONS`, `LIABILITIES`, `HOLDINGS`. If the Item does not support the product, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`NEW_ACCOUNTS_AVAILABLE`: Fired to indicate that a new account is available on the Item and you can launch update mode to request access to it.\n\n`SMS_MICRODEPOSITS_VERIFICATION`: Fired when a given Same-Day Micro-deposit Item is verified via SMS verification.\n\n`LOGIN_REPAIRED`: Fired when an Item recovers from the `ITEM_LOGIN_REQUIRED` without the user going through update mode in your app.\n\n`PENDING_DISCONNECT`: Fired when an Item will stop working in the near future (e.g. due to a planned bank migration) and must be sent through update mode to continue working.\n\n`CONSENT_UPDATED`: Fired when the user changes the consent duration at their institution and the Item's `consent_expiration_time` changes. Sandbox Items have no stored consent expiration, so the payload's `consent_expiration_time` is one year from the time the webhook is fired.\n\n`RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If your client is not enabled for Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If your client is not enabled for Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`PRODUCT_READY`: Assets webhook to be fired when a given asset report has been successfully generated. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`ERROR`: Assets webhook to be fired when asset report generation has failed. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`USER_PERMISSION_REVOKED`: Indicates an end user has revoked the permission that they previously granted to access an Item. May not always fire upon revocation, as some institutions' consent portals do not trigger this webhook. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.\n\n`USER_ACCOUNT_REVOKED`: Fired when an end user has revoked access to their account on the Data Provider's portal. This webhook is currently sent only for Chase, PNC, and Truist Items, but may be sent in the future for other financial institutions. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production (except for webhooks of type `TRANSFER`).",
    successDescription: 'success',
  })
  .input(SandboxItemFireWebhookRequestSchema)
  .output(SandboxItemFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxUserFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/user/fire_webhook',
    tags: ['plaid'],
    summary: 'Fire a test user webhook',
    description:
      '`/sandbox/user/fire_webhook` functions the same as `/sandbox/item/fire_webhook`, but fires webhooks associated with a user rather than an Item. This endpoint can trigger the following webhooks:\n\n`USER_CHECK_REPORT_READY`: Fired when a Check Report is ready to be retrieved.\n\n`USER_CHECK_REPORT_FAILED`: Fired when a Check Report has failed to generate.\n\n`CHECK_REPORT_READY` / `CHECK_REPORT_FAILED`: The equivalents of the above for integrations that predate the [New User APIs](https://plaid.com/docs/api/users/user-apis).\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production.',
    successDescription: 'success',
  })
  .input(SandboxUserFireWebhookRequestSchema)
  .output(SandboxUserFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemResetLogin = os
  .route({
    method: 'POST',
    path: '/sandbox/item/reset_login',
    tags: ['plaid'],
    summary: 'Force a Sandbox Item into an error state',
    description:
      "`/sandbox/item/reset_login` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, you can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
  })
  .input(SandboxItemResetLoginRequestSchema)
  .output(SandboxItemResetLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemApplicationSeed = os
  .route({
    method: 'POST',
    path: '/sandbox/item/application/seed',
    tags: ['plaid'],
    summary: 'Seed a connected application for a Permissions Manager sandbox item',
    description:
      "`/sandbox/item/application/seed` creates a test connected application on an existing Permissions Manager Item's login. The seeded application will appear in subsequent calls to `/item/application/list`.\n\nThe `access_token` must belong to a Permissions Manager Item created via `/item/import` in Sandbox. The `application_id` identifies the application to seed as a connected app. To disconnect a seeded application, use `/item/application/unlink`.",
  })
  .input(SandboxItemApplicationSeedRequestSchema)
  .output(SandboxItemApplicationSeedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxFdxConsentSeed = os
  .route({
    method: 'POST',
    path: '/sandbox/fdx/consent/seed',
    tags: ['plaid'],
    summary: 'Seed an FDX consent grant for a sandbox data partner',
    description:
      "`/sandbox/fdx/consent/seed` creates a test FDX consent grant (and a backing Item) for a data provider's customer in Sandbox, so the FDX Consent API endpoints can be exercised end-to-end without a live data provider connection.\n\n`customer_id` is the data provider's identifier for the end user and `application_id` identifies the data recipient application the consent is granted to; both are required. Optionally provide `consent_id` (a UUIDv4) to control the seeded grant's identifier; one is generated when omitted. The seeded grant is returned by `/fdx/consents` and `/fdx/consents/{consentId}`, and can be revoked via `/fdx/consents/{consentId}/revocation`.",
  })
  .input(SandboxFdxConsentSeedRequestSchema)
  .output(SandboxFdxConsentSeedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemSetVerificationStatus = os
  .route({
    method: 'POST',
    path: '/sandbox/item/set_verification_status',
    tags: ['plaid'],
    summary: 'Set verification status for Sandbox account',
    description:
      'The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in the Sandbox in order to simulate the Automated Micro-deposit flow.\n\nFor more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).',
  })
  .input(SandboxItemSetVerificationStatusRequestSchema)
  .output(SandboxItemSetVerificationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxUserResetLogin = os
  .route({
    method: 'POST',
    path: '/sandbox/user/reset_login',
    tags: ['plaid'],
    summary: 'Force item(s) for a Sandbox User into an error state',
    description:
      "`/sandbox/user/reset_login` functions the same as `/sandbox/item/reset_login`, but will modify Items related to a User. This endpoint forces each Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/user/reset_login`, you can then use Plaid Link update mode to restore Items associated with the User to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
  })
  .input(SandboxUserResetLoginRequestSchema)
  .output(SandboxUserResetLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxBankTransferSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/bank_transfer/simulate',
    tags: ['plaid'],
    summary: '(Deprecated) Simulate a bank transfer event in Sandbox',
    description:
      'Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    deprecated: true,
  })
  .input(SandboxBankTransferSimulateRequestSchema)
  .output(SandboxBankTransferSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferSweepSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/sweep/simulate',
    tags: ['plaid'],
    summary: 'Simulate creating a sweep',
    description:
      'Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all transfers with a sweep status of `swept` will become `swept_settled`, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.',
  })
  .input(SandboxTransferSweepSimulateRequestSchema)
  .output(SandboxTransferSweepSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/simulate',
    tags: ['plaid'],
    summary: 'Simulate a transfer event in Sandbox',
    description:
      'Use the `/sandbox/transfer/simulate` endpoint to simulate a transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
  })
  .input(SandboxTransferSimulateRequestSchema)
  .output(SandboxTransferSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferRefundSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/refund/simulate',
    tags: ['plaid'],
    summary: 'Simulate a refund event in Sandbox',
    description:
      'Use the `/sandbox/transfer/refund/simulate` endpoint to simulate a refund event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
  })
  .input(SandboxTransferRefundSimulateRequestSchema)
  .output(SandboxTransferRefundSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferLedgerSimulateAvailable = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/ledger/simulate_available',
    tags: ['plaid'],
    summary: 'Simulate converting pending balance to available balance',
    description:
      'Use the `/sandbox/transfer/ledger/simulate_available` endpoint to simulate converting pending balance to available balance for all originators in the Sandbox environment.',
  })
  .input(SandboxTransferLedgerSimulateAvailableRequestSchema)
  .output(SandboxTransferLedgerSimulateAvailableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferLedgerDepositSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/ledger/deposit/simulate',
    tags: ['plaid'],
    summary: 'Simulate a ledger deposit event in Sandbox',
    description:
      'Use the `/sandbox/transfer/ledger/deposit/simulate` endpoint to simulate a ledger deposit event in the Sandbox environment.',
  })
  .input(SandboxTransferLedgerDepositSimulateRequestSchema)
  .output(SandboxTransferLedgerDepositSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferLedgerWithdrawSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/ledger/withdraw/simulate',
    tags: ['plaid'],
    summary: 'Simulate a ledger withdraw event in Sandbox',
    description:
      'Use the `/sandbox/transfer/ledger/withdraw/simulate` endpoint to simulate a ledger withdraw event in the Sandbox environment.',
  })
  .input(SandboxTransferLedgerWithdrawSimulateRequestSchema)
  .output(SandboxTransferLedgerWithdrawSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/fire_webhook',
    tags: ['plaid'],
    summary: 'Manually fire a Transfer webhook',
    description:
      'Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a `TRANSFER_EVENTS_UPDATE` webhook in the Sandbox environment.',
  })
  .input(SandboxTransferFireWebhookRequestSchema)
  .output(SandboxTransferFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferTestClockCreate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/test_clock/create',
    tags: ['plaid'],
    summary: 'Create a test clock',
    description:
      'Use the `/sandbox/transfer/test_clock/create` endpoint to create a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. Test clocks are used for testing recurring transfers in Sandbox.\n\nA test clock can be associated with up to 5 recurring transfers.',
  })
  .input(SandboxTransferTestClockCreateRequestSchema)
  .output(SandboxTransferTestClockCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferTestClockAdvance = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/test_clock/advance',
    tags: ['plaid'],
    summary: 'Advance a test clock',
    description:
      'Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.\n\nIf a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.\n\nFor example, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.\n\nThe advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.\n\nFor example, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.',
  })
  .input(SandboxTransferTestClockAdvanceRequestSchema)
  .output(SandboxTransferTestClockAdvanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferTestClockGet = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/test_clock/get',
    tags: ['plaid'],
    summary: 'Get a test clock',
    description:
      'Use the `/sandbox/transfer/test_clock/get` endpoint to get a `test_clock` in the Sandbox environment.',
  })
  .input(SandboxTransferTestClockGetRequestSchema)
  .output(SandboxTransferTestClockGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferTestClockList = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/test_clock/list',
    tags: ['plaid'],
    summary: 'List test clocks',
    description:
      'Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by descending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.',
  })
  .input(SandboxTransferTestClockListRequestSchema)
  .output(SandboxTransferTestClockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxPaymentProfileResetLogin = os
  .route({
    method: 'POST',
    path: '/sandbox/payment_profile/reset_login',
    tags: ['plaid'],
    summary: 'Reset the login of a Payment Profile',
    description:
      '`/sandbox/payment_profile/reset_login` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.\n\n After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.\n\n In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).',
    deprecated: true,
  })
  .input(SandboxPaymentProfileResetLoginRequestSchema)
  .output(SandboxPaymentProfileResetLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxPaymentSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/payment/simulate',
    tags: ['plaid'],
    summary: 'Simulate a payment event in Sandbox',
    description:
      'Use the `/sandbox/payment/simulate` endpoint to simulate various payment events in the Sandbox environment. This endpoint will trigger the corresponding payment status webhook.',
  })
  .input(SandboxPaymentSimulateRequestSchema)
  .output(SandboxPaymentSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxBankTransferFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/bank_transfer/fire_webhook',
    tags: ['plaid'],
    summary: '(Deprecated) Manually fire a Bank Transfer webhook',
    description:
      'Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.',
    deprecated: true,
  })
  .input(SandboxBankTransferFireWebhookRequestSchema)
  .output(SandboxBankTransferFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxIncomeFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/income/fire_webhook',
    tags: ['plaid'],
    summary: 'Manually fire an Income webhook',
    description:
      'Use the `/sandbox/income/fire_webhook` endpoint to manually trigger a Payroll or Document Income webhook in the Sandbox environment.',
  })
  .input(SandboxIncomeFireWebhookRequestSchema)
  .output(SandboxIncomeFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxBankIncomeFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/bank_income/fire_webhook',
    tags: ['plaid'],
    summary: '(Deprecated) Manually fire a Bank Income webhook in Sandbox',
    description:
      'Use the `/sandbox/bank_income/fire_webhook` endpoint to manually trigger a Bank Income webhook in the Sandbox environment.',
    deprecated: true,
  })
  .input(SandboxBankIncomeFireWebhookRequestSchema)
  .output(SandboxBankIncomeFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxCraCashflowUpdatesUpdate = os
  .route({
    method: 'POST',
    path: '/sandbox/cra/cashflow_updates/update',
    tags: ['plaid'],
    summary: 'Trigger an update for Cash Flow Updates',
    description:
      'Use the `/sandbox/cra/cashflow_updates/update` endpoint to manually trigger an update for the legacy Cash Flow Updates product in the Sandbox environment. To simulate a report generation for a CRA Servicing subscription, use `/sandbox/cra/servicing/simulate`.',
  })
  .input(SandboxCraCashflowUpdatesUpdateRequestSchema)
  .output(SandboxCraCashflowUpdatesUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxCraServicingSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/cra/servicing/simulate',
    tags: ['plaid'],
    summary: 'Simulate a CRA Servicing report',
    description:
      'Use the `/sandbox/cra/servicing/simulate` endpoint to synchronously seed a CRA Servicing report in the Sandbox environment and return a `report_id` that can be fetched via `/cra/check_report/base_report/get` or `/cra/check_report/income_insights/get`. This endpoint also fires a `CRA_REPORT_UPDATED` webhook, mirroring the notification a live subscription would emit.',
  })
  .input(SandboxCraServicingSimulateRequestSchema)
  .output(SandboxCraServicingSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxOauthSelectAccounts = os
  .route({
    method: 'POST',
    path: '/sandbox/oauth/select_accounts',
    tags: ['plaid'],
    summary: 'Save the selected accounts when connecting to the Platypus OAuth institution',
    description: 'Save the selected accounts when connecting to the Platypus OAuth institution',
  })
  .input(SandboxOauthSelectAccountsRequestSchema)
  .output(SandboxOauthSelectAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
