import { os } from '@orpc/server'
import {
  ProcessorAccountGetRequestSchema,
  ProcessorAccountGetResponseSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorIdentityMatchRequestSchema,
  ProcessorIdentityMatchResponseSchema,
  ProcessorInvestmentsAuthGetRequestSchema,
  ProcessorInvestmentsAuthGetResponseSchema,
  ProcessorInvestmentsHoldingsGetRequestSchema,
  ProcessorInvestmentsHoldingsGetResponseSchema,
  ProcessorInvestmentsTransactionsGetRequestSchema,
  ProcessorInvestmentsTransactionsGetResponseSchema,
  ProcessorLiabilitiesGetRequestSchema,
  ProcessorLiabilitiesGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalPrepareRequestSchema,
  ProcessorSignalPrepareResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
  ProcessorTokenPermissionsGetRequestSchema,
  ProcessorTokenPermissionsGetResponseSchema,
  ProcessorTokenPermissionsSetRequestSchema,
  ProcessorTokenPermissionsSetResponseSchema,
  ProcessorTokenWebhookUpdateRequestSchema,
  ProcessorTokenWebhookUpdateResponseSchema,
  ProcessorTransactionsGetRequestSchema,
  ProcessorTransactionsGetResponseSchema,
  ProcessorTransactionsRecurringGetRequestSchema,
  ProcessorTransactionsRecurringGetResponseSchema,
  ProcessorTransactionsRefreshRequestSchema,
  ProcessorTransactionsRefreshResponseSchema,
  ProcessorTransactionsSyncRequestSchema,
  ProcessorTransactionsSyncResponseSchema,
} from '../components'

export const postProcessorAuthGet = os
  .route({
    method: 'POST',
    path: '/processor/auth/get',
    tags: ['plaid'],
    summary: 'Retrieve Auth data',
    description:
      "The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking, savings, or cash management account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.\n\nVersioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14).\n",
    successDescription: 'success',
  })
  .input(ProcessorAuthGetRequestSchema)
  .output(ProcessorAuthGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorAccountGet = os
  .route({
    method: 'POST',
    path: '/processor/account/get',
    tags: ['plaid'],
    summary: 'Retrieve the account associated with a processor token',
    description:
      'This endpoint returns the account associated with a given processor token.\n\nThis endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, the account balance returned may not be up-to-date; for real-time balance information, use `/processor/balance/get` instead. Note that some information is nullable.\n',
  })
  .input(ProcessorAccountGetRequestSchema)
  .output(ProcessorAccountGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorInvestmentsHoldingsGet = os
  .route({
    method: 'POST',
    path: '/processor/investments/holdings/get',
    tags: ['plaid'],
    summary: 'Retrieve Investment Holdings',
    description:
      'This endpoint returns the stock position data of the account associated with a given processor token.\n',
  })
  .input(ProcessorInvestmentsHoldingsGetRequestSchema)
  .output(ProcessorInvestmentsHoldingsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorInvestmentsAuthGet = os
  .route({
    method: 'POST',
    path: '/processor/investments/auth/get',
    tags: ['plaid'],
    summary: 'Get investment account authentication data',
    description:
      'The `/processor/investments/auth/get` endpoint allows you to retrieve information about the account\nauthorized by a processor token, including account numbers, account owners, holdings, and data provenance information.\n\nTo receive Investments Auth webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.\n',
    successDescription: 'success',
  })
  .input(ProcessorInvestmentsAuthGetRequestSchema)
  .output(ProcessorInvestmentsAuthGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorInvestmentsTransactionsGet = os
  .route({
    method: 'POST',
    path: '/processor/investments/transactions/get',
    tags: ['plaid'],
    summary: 'Get investment transactions data',
    description:
      'The `/processor/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for the investment account associated with the processor token.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with the account, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/processor/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/processor/investments/transactions/get` immediately after Link may take up to one to two minutes to return.\n\nData returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/processor/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/processor/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.\n\nTo receive Investments Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.',
  })
  .input(ProcessorInvestmentsTransactionsGetRequestSchema)
  .output(ProcessorInvestmentsTransactionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTransactionsGet = os
  .route({
    method: 'POST',
    path: '/processor/transactions/get',
    tags: ['plaid'],
    summary: 'Get transaction data',
    description:
      "The `/processor/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and loan-type accounts (coverage may be limited). Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/processor/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\n\nDue to the potentially large number of transactions associated with a processor token, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions.\n\nData returned by `/processor/transactions/get` will be the data available for the processor token as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. To force Plaid to check for new transactions, you can use the `/processor/transactions/refresh` endpoint.\n\nNote that data may not be immediately available to `/processor/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/processor/transactions/get`, if it wasn't. If no transaction history is ready when `/processor/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.",
  })
  .input(ProcessorTransactionsGetRequestSchema)
  .output(ProcessorTransactionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTransactionsSync = os
  .route({
    method: 'POST',
    path: '/processor/transactions/sync',
    tags: ['plaid'],
    summary: 'Get incremental transaction updates on a processor token',
    description:
      '\nThe `/processor/transactions/sync` endpoint retrieves transactions associated with an Item and can fetch updates using a cursor to track which updates have already been seen.\n\nFor important instructions on integrating with `/processor/transactions/sync`, see the [Transactions integration overview](https://plaid.com/docs/transactions/#integration-overview). If you are migrating from an existing integration using `/processor/transactions/get`, see the [Transactions Sync migration guide](https://plaid.com/docs/transactions/sync-migration/).\n\nThis endpoint supports `credit`, `depository`, and `loan`-type accounts. For `investments` accounts, use `/processor/investments/transactions/get` instead.\n\nWhen retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/processor/transactions/sync` fails when retrieving a paginated update (e.g. due to the [`TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION`](https://plaid.com/docs/errors/transactions/#transactions_sync_mutation_during_pagination) error), the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.\n\nIf transactions data is not yet available for the Item, which can happen if the Item was not initialized with transactions during the `/link/token/create` call or if `/processor/transactions/sync` was called within a few seconds of Item creation, `/processor/transactions/sync` will return empty transactions arrays.\n\nPlaid typically checks for new transactions data between one and four times per day, depending on the institution. To find out when transactions were last updated for an Item, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/processor/transactions/refresh` endpoint.\n\nTo be alerted when new transactions are available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.',
  })
  .input(ProcessorTransactionsSyncRequestSchema)
  .output(ProcessorTransactionsSyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTransactionsRefresh = os
  .route({
    method: 'POST',
    path: '/processor/transactions/refresh',
    tags: ['plaid'],
    summary: 'Refresh transaction data',
    description:
      '`/processor/transactions/refresh` is an optional endpoint for users of the Transactions product. It initiates an on-demand extraction to fetch the newest transactions for a processor token. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Transactions-enabled processor token. If changes to transactions are discovered after calling `/processor/transactions/refresh`, Plaid will fire a webhook: for `/processor/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/processor/transactions/sync` and `/processor/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/processor/transactions/get` or `/processor/transactions/sync`. Note that the `/processor/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/processor/transactions/refresh` is offered as an add-on to Transactions and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
  })
  .input(ProcessorTransactionsRefreshRequestSchema)
  .output(ProcessorTransactionsRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTransactionsRecurringGet = os
  .route({
    method: 'POST',
    path: '/processor/transactions/recurring/get',
    tags: ['plaid'],
    summary: 'Fetch recurring transaction streams',
    description:
      "The `/processor/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user's checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.\n\nThis endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.\n\nThis endpoint can only be called on a processor token that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/processor/transactions/get` or `/processor/transactions/sync`). Once all historical transactions have been fetched, call `/processor/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook. To know when historical transactions have been fetched, if you are using `/processor/transactions/sync` listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#SyncUpdatesAvailableWebhook-historical-update-complete) webhook and check that the `historical_update_complete` field in the payload is `true`. If using `/processor/transactions/get`, listen for the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook.\n\nAfter the initial call, you can call the `/processor/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.",
  })
  .input(ProcessorTransactionsRecurringGetRequestSchema)
  .output(ProcessorTransactionsRecurringGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorSignalEvaluate = os
  .route({
    method: 'POST',
    path: '/processor/signal/evaluate',
    tags: ['plaid'],
    summary: 'Evaluate a planned ACH transaction',
    description:
      "Use `/processor/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.\n\n`/processor/signal/evaluate` uses Rulesets that are configured on the end customer's Dashboard and can be used with either the Signal Transaction Scores product or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. Note that only customer-configured rulesets work with this endpoint; as a processor partner, you cannot create or configure your own rulesets. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).\n\nNote: This request may have higher latency if Signal Transaction Scores is being added to an existing Item for the first time, or when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data.",
  })
  .input(ProcessorSignalEvaluateRequestSchema)
  .output(ProcessorSignalEvaluateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorSignalDecisionReport = os
  .route({
    method: 'POST',
    path: '/processor/signal/decision/report',
    tags: ['plaid'],
    summary: 'Report whether you initiated an ACH transaction',
    description:
      "After you call `/processor/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/processor/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/processor/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/processor/signal/decision/report` again for the transaction to correct Plaid's records.\n\nIf you are using Plaid Transfer as your payment processor, you also do not need to call `/processor/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.\n\nIf using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.",
  })
  .input(ProcessorSignalDecisionReportRequestSchema)
  .output(ProcessorSignalDecisionReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorSignalReturnReport = os
  .route({
    method: 'POST',
    path: '/processor/signal/return/report',
    tags: ['plaid'],
    summary: 'Report a return for an ACH transaction',
    description:
      'Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.\n\nIf you are using the [Plaid Transfer product](https://plaid.com/docs/transfer) to create transfers, it is not necessary to use this endpoint, as Plaid already knows whether the transfer was returned.',
  })
  .input(ProcessorSignalReturnReportRequestSchema)
  .output(ProcessorSignalReturnReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorSignalPrepare = os
  .route({
    method: 'POST',
    path: '/processor/signal/prepare',
    tags: ['plaid'],
    summary: 'Opt-in a processor token to Signal',
    description:
      'When a processor token is not initialized with `signal`, call `/processor/signal/prepare` to opt-in that processor token to the data collection process, which will improve the accuracy of the Signal Transaction Score.\n\nIf this endpoint is called with a processor token that is already initialized with `signal`, it will return a 200 response and will not modify the processor token.',
  })
  .input(ProcessorSignalPrepareRequestSchema)
  .output(ProcessorSignalPrepareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorBankTransferCreate = os
  .route({
    method: 'POST',
    path: '/processor/bank_transfer/create',
    tags: ['plaid'],
    summary: '(Deprecated) Create a bank transfer as a processor',
    description:
      'Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor',
    deprecated: true,
  })
  .input(ProcessorBankTransferCreateRequestSchema)
  .output(ProcessorBankTransferCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorLiabilitiesGet = os
  .route({
    method: 'POST',
    path: '/processor/liabilities/get',
    tags: ['plaid'],
    summary: 'Retrieve Liabilities data',
    description:
      'The `/processor/liabilities/get` endpoint returns various details about a loan or credit account. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Currently supported account types are account type `credit` with account subtype `credit card` or `paypal`, and account type `loan` with account subtype `student` or `mortgage`.\n\nThe types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/processor/liabilities/get`.\n\nNote: This request may take some time to complete if `liabilities` was not specified as an initial product when creating the processor token. This is because Plaid must communicate directly with the institution to retrieve the additional data.',
  })
  .input(ProcessorLiabilitiesGetRequestSchema)
  .output(ProcessorLiabilitiesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorIdentityGet = os
  .route({
    method: 'POST',
    path: '/processor/identity/get',
    tags: ['plaid'],
    summary: 'Retrieve Identity data',
    description:
      'The `/processor/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses.',
  })
  .input(ProcessorIdentityGetRequestSchema)
  .output(ProcessorIdentityGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorIdentityMatch = os
  .route({
    method: 'POST',
    path: '/processor/identity/match',
    tags: ['plaid'],
    summary: 'Retrieve identity match score',
    description:
      "The `/processor/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nFields within the `balances` object will always be null when retrieved by `/processor/identity/match`. Instead, use the `/processor/balance/get` endpoint to retrieve balance data.",
  })
  .input(ProcessorIdentityMatchRequestSchema)
  .output(ProcessorIdentityMatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorBalanceGet = os
  .route({
    method: 'POST',
    path: '/processor/balance/get',
    tags: ['plaid'],
    summary: 'Retrieve Balance data',
    description:
      'The `/processor/balance/get` endpoint returns the real-time balance for the account associated with the processor token. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. ',
  })
  .input(ProcessorBalanceGetRequestSchema)
  .output(ProcessorBalanceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTokenCreate = os
  .route({
    method: 'POST',
    path: '/processor/token/create',
    tags: ['plaid'],
    summary: 'Create processor token',
    description:
      "Used to create a token suitable for sending to one of Plaid's partners to enable integrations. To create a Stripe bank account token (`btok_...`), use `/processor/stripe/bank_account_token/create`. If using multiple processors, multiple different processor tokens can be created for a single access token. Once created, a processor token for a given Item can be modified by calling `/processor/token/permissions/set`. To revoke the processor's access, the entire Item must be deleted by calling `/item/remove`.",
  })
  .input(ProcessorTokenCreateRequestSchema)
  .output(ProcessorTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTokenPermissionsSet = os
  .route({
    method: 'POST',
    path: '/processor/token/permissions/set',
    tags: ['plaid'],
    summary: "Control a processor's access to products",
    description:
      "Used to control a processor's access to products on the given processor token. By default, a processor will have access to all available products on the corresponding item. To restrict access to a particular set of products, call this endpoint with the desired products. To restore access to all available products, call this endpoint with an empty list. This endpoint can be called multiple times as your needs and your processor's needs change.",
  })
  .input(ProcessorTokenPermissionsSetRequestSchema)
  .output(ProcessorTokenPermissionsSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTokenPermissionsGet = os
  .route({
    method: 'POST',
    path: '/processor/token/permissions/get',
    tags: ['plaid'],
    summary: "Get a processor token's product permissions",
    description:
      "Used to get a processor token's product permissions. The `products` field will be an empty list if the processor can access all available products.",
  })
  .input(ProcessorTokenPermissionsGetRequestSchema)
  .output(ProcessorTokenPermissionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTokenWebhookUpdate = os
  .route({
    method: 'POST',
    path: '/processor/token/webhook/update',
    tags: ['plaid'],
    summary: "Update a processor token's webhook URL",
    description:
      'This endpoint allows you, the processor, to update the webhook URL associated with a processor token. This request triggers a `WEBHOOK_UPDATE_ACKNOWLEDGED` webhook to the newly specified webhook URL.',
  })
  .input(ProcessorTokenWebhookUpdateRequestSchema)
  .output(ProcessorTokenWebhookUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorStripeBankAccountTokenCreate = os
  .route({
    method: 'POST',
    path: '/processor/stripe/bank_account_token/create',
    tags: ['plaid'],
    summary: 'Create Stripe bank account token',
    description:
      "\nUsed to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).\n\nNote that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.\n\nTo revoke a bank account token, the entire underlying access token must be revoked using `/item/remove`.",
  })
  .input(ProcessorStripeBankAccountTokenCreateRequestSchema)
  .output(ProcessorStripeBankAccountTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorApexProcessorTokenCreate = os
  .route({
    method: 'POST',
    path: '/processor/apex/processor_token/create',
    tags: ['plaid'],
    summary: 'Create Apex processor token',
    description:
      'Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.',
  })
  .input(ProcessorApexProcessorTokenCreateRequestSchema)
  .output(ProcessorTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
