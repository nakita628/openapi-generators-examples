import { os } from '@orpc/server'
import {
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
} from '../components'

export const postProcessorApexProcessorTokenCreate = os
  .route({
    method: 'POST',
    path: '/processor/apex/processor_token/create',
    tags: ['plaid'],
    summary: 'Create Apex bank account token',
    description:
      'Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.',
  })
  .input(ProcessorApexProcessorTokenCreateRequestSchema)
  .output(ProcessorTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorAuthGet = os
  .route({
    method: 'POST',
    path: '/processor/auth/get',
    tags: ['plaid'],
    summary: 'Retrieve Auth data',
    description:
      "The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking or savings account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.\n\nVersioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14).\n",
    successDescription: 'success',
  })
  .input(ProcessorAuthGetRequestSchema)
  .output(ProcessorAuthGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorBalanceGet = os
  .route({
    method: 'POST',
    path: '/processor/balance/get',
    tags: ['plaid'],
    summary: 'Retrieve Balance data',
    description:
      "The `/processor/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. ",
  })
  .input(ProcessorBalanceGetRequestSchema)
  .output(ProcessorBalanceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorBankTransferCreate = os
  .route({
    method: 'POST',
    path: '/processor/bank_transfer/create',
    tags: ['plaid'],
    summary: 'Create a bank transfer as a processor',
    description:
      'Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor',
  })
  .input(ProcessorBankTransferCreateRequestSchema)
  .output(ProcessorBankTransferCreateResponseSchema)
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

export const postProcessorSignalDecisionReport = os
  .route({
    method: 'POST',
    path: '/processor/signal/decision/report',
    tags: ['plaid'],
    summary: 'Report whether you initiated an ACH transaction',
    description:
      'After calling `/processor/signal/evaluate`, call `/processor/signal/decision/report` to report whether the transaction was initiated. This endpoint will return an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error if called a second time with a different value for `initiated`.',
  })
  .input(ProcessorSignalDecisionReportRequestSchema)
  .output(ProcessorSignalDecisionReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorSignalEvaluate = os
  .route({
    method: 'POST',
    path: '/processor/signal/evaluate',
    tags: ['plaid'],
    summary: 'Evaluate a planned ACH transaction',
    description:
      'Use `/processor/signal/evaluate` to evaluate a planned ACH transaction as a processor to get a return risk assessment (such as a risk score and risk tier) and additional risk signals.\n\nIn order to obtain a valid score for an ACH transaction, Plaid must have an access token for the account, and the Item must be healthy (receiving product updates) or have recently been in a healthy state. If the transaction does not meet eligibility requirements, an error will be returned corresponding to the underlying cause. If `/processor/signal/evaluate` is called on the same transaction multiple times within a 24-hour period, cached results may be returned. For more information please refer to our error documentation on [item errors](/docs/errors/item/) and [Link in Update Mode](/docs/link/update-mode/).\n\nNote: This request may take some time to complete if Signal is being added to an existing Item. This is because Plaid must communicate directly with the institution when retrieving the data for the first time.',
  })
  .input(ProcessorSignalEvaluateRequestSchema)
  .output(ProcessorSignalEvaluateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorSignalReturnReport = os
  .route({
    method: 'POST',
    path: '/processor/signal/return/report',
    tags: ['plaid'],
    summary: 'Report a return for an ACH transaction',
    description:
      'Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.',
  })
  .input(ProcessorSignalReturnReportRequestSchema)
  .output(ProcessorSignalReturnReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorStripeBankAccountTokenCreate = os
  .route({
    method: 'POST',
    path: '/processor/stripe/bank_account_token/create',
    tags: ['plaid'],
    summary: 'Create Stripe bank account token',
    description:
      "\nUsed to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).\n\nNote that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.\n\nBank account tokens can also be revoked, using `/item/remove`.'",
  })
  .input(ProcessorStripeBankAccountTokenCreateRequestSchema)
  .output(ProcessorStripeBankAccountTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProcessorTokenCreate = os
  .route({
    method: 'POST',
    path: '/processor/token/create',
    tags: ['plaid'],
    summary: 'Create processor token',
    description:
      "Used to create a token suitable for sending to one of Plaid's partners to enable integrations. Note that Stripe partnerships use bank account tokens instead; see `/processor/stripe/bank_account_token/create` for creating tokens for use with Stripe integrations. Once created, a processor token for a given Item cannot be modified or updated. If the account must be linked to a new or different partner resource, create a new Item by having the user go through the Link flow again; a new processor token can then be created from the new `access_token`. Processor tokens can also be revoked, using `/item/remove`.",
  })
  .input(ProcessorTokenCreateRequestSchema)
  .output(ProcessorTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
