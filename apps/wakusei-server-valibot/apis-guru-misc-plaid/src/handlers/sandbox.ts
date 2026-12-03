import { os } from '@orpc/server'
import {
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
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
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferRepaymentSimulateRequestSchema,
  SandboxTransferRepaymentSimulateResponseSchema,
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
} from '../components'

export const postSandboxBankTransferFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/bank_transfer/fire_webhook',
    tags: ['plaid'],
    summary: 'Manually fire a Bank Transfer webhook',
    description:
      'Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.',
  })
  .input(SandboxBankTransferFireWebhookRequestSchema)
  .output(SandboxBankTransferFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxBankTransferSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/bank_transfer/simulate',
    tags: ['plaid'],
    summary: 'Simulate a bank transfer event in Sandbox',
    description:
      'Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
  })
  .input(SandboxBankTransferSimulateRequestSchema)
  .output(SandboxBankTransferSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxIncomeFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/income/fire_webhook',
    tags: ['plaid'],
    summary: 'Manually fire an Income webhook',
    description:
      'Use the `/sandbox/income/fire_webhook` endpoint to manually trigger an Income webhook in the Sandbox environment.',
  })
  .input(SandboxIncomeFireWebhookRequestSchema)
  .output(SandboxIncomeFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/item/fire_webhook',
    tags: ['plaid'],
    summary: 'Fire a test webhook',
    description:
      'The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:\n\n`DEFAULT_UPDATE`: Transactions update webhook to be fired for a given Sandbox Item. If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`NEW_ACCOUNTS_AVAILABLE`: Webhook to be fired for a given Sandbox Item created with Account Select v2.\n\n`AUTH_DATA_UPDATE`: Webhook to be fired for a given Sandbox Item created with Auth as an enabled product.\n\n`RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If the Item does not support Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production or Development.',
    successDescription: 'success',
  })
  .input(SandboxItemFireWebhookRequestSchema)
  .output(SandboxItemFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemResetLogin = os
  .route({
    method: 'POST',
    path: '/sandbox/item/reset_login',
    tags: ['plaid'],
    summary: 'Force a Sandbox Item into an error state',
    description:
      "`/sandbox/item/reset_login/` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, You can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\n\n\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
  })
  .input(SandboxItemResetLoginRequestSchema)
  .output(SandboxItemResetLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxItemSetVerificationStatus = os
  .route({
    method: 'POST',
    path: '/sandbox/item/set_verification_status',
    tags: ['plaid'],
    summary: 'Set verification status for Sandbox account',
    description:
      'The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in in the Sandbox in order to simulate the Automated Micro-deposit flow.\n\nNote that not all Plaid developer accounts are enabled for micro-deposit based verification by default. Your account must be enabled for this feature in order to test it in Sandbox. To enable this features or check your status, contact your account manager or [submit a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access).\n\nFor more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).',
  })
  .input(SandboxItemSetVerificationStatusRequestSchema)
  .output(SandboxItemSetVerificationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxOauthSelectAccounts = os
  .route({
    method: 'POST',
    path: '/sandbox/oauth/select_accounts',
    tags: ['plaid'],
    summary: 'Save the selected accounts when connecting to the Platypus Oauth institution',
    description: 'Save the selected accounts when connecting to the Platypus Oauth institution',
  })
  .input(SandboxOauthSelectAccountsRequestSchema)
  .output(SandboxOauthSelectAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxPaymentProfileResetLogin = os
  .route({
    method: 'POST',
    path: '/sandbox/payment_profile/reset_login',
    tags: ['plaid'],
    summary: 'Reset the login of a Payment Profile',
    description:
      '`/sandbox/payment_profile/reset_login/` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.\n\n After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.\n\n In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).',
  })
  .input(SandboxPaymentProfileResetLoginRequestSchema)
  .output(SandboxPaymentProfileResetLoginResponseSchema)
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
      'Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data. `/sandbox/public_token/create` cannot be used with OAuth institutions.',
    successDescription: 'success',
  })
  .input(SandboxPublicTokenCreateRequestSchema)
  .output(SandboxPublicTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferFireWebhook = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/fire_webhook',
    tags: ['plaid'],
    summary: 'Manually fire a Transfer webhook',
    description:
      'Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a Transfer webhook in the Sandbox environment.',
  })
  .input(SandboxTransferFireWebhookRequestSchema)
  .output(SandboxTransferFireWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferRepaymentSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/repayment/simulate',
    tags: ['plaid'],
    summary: 'Trigger the creation of a repayment',
    description:
      'Use the `/sandbox/transfer/repayment/simulate` endpoint to trigger the creation of a repayment. As a side effect of calling this route, a repayment is created that includes all unreimbursed returns of guaranteed transfers. If there are no such returns, an 400 error is returned.',
  })
  .input(SandboxTransferRepaymentSimulateRequestSchema)
  .output(SandboxTransferRepaymentSimulateResponseSchema)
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

export const postSandboxTransferSweepSimulate = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/sweep/simulate',
    tags: ['plaid'],
    summary: 'Simulate creating a sweep',
    description:
      'Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.',
  })
  .input(SandboxTransferSweepSimulateRequestSchema)
  .output(SandboxTransferSweepSimulateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTransferTestClockAdvance = os
  .route({
    method: 'POST',
    path: '/sandbox/transfer/test_clock/advance',
    tags: ['plaid'],
    summary: 'Advance a test clock',
    description:
      'Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.\n\nIf a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.\nFor instance, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.\n\nThe advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.\nFor instance, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.',
  })
  .input(SandboxTransferTestClockAdvanceRequestSchema)
  .output(SandboxTransferTestClockAdvanceResponseSchema)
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
      'Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by ascending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.',
  })
  .input(SandboxTransferTestClockListRequestSchema)
  .output(SandboxTransferTestClockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
