import { os } from '@orpc/server'
import {
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsEnhanceGetRequestSchema,
  TransactionsEnhanceGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
} from '../components'

export const postBetaCreditV1BankEmploymentGet = os
  .route({
    method: 'POST',
    path: '/beta/credit/v1/bank_employment/get',
    tags: ['plaid'],
    summary: 'Retrieve information from the bank accounts used for employment verification',
    description:
      '`/credit/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.',
  })
  .input(CreditBankEmploymentGetRequestSchema)
  .output(CreditBankEmploymentGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsRulesV1Create = os
  .route({
    method: 'POST',
    path: '/beta/transactions/rules/v1/create',
    tags: ['plaid'],
    summary: 'Create transaction category rule',
    description:
      "The `/transactions/rules/v1/create` endpoint creates transaction categorization rules.\n\nRules will be applied on the Item's transactions returned in `/transactions/get` response.\n\nThe product is currently in beta. To request access, contact transactions-feedback@plaid.com.",
  })
  .input(TransactionsRulesCreateRequestSchema)
  .output(TransactionsRulesCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsRulesV1List = os
  .route({
    method: 'POST',
    path: '/beta/transactions/rules/v1/list',
    tags: ['plaid'],
    summary: 'Return a list of rules created for the Item associated with the access token.',
    description:
      'The `/transactions/rules/v1/list` returns a list of transaction rules created for the Item associated with the access token.',
  })
  .input(TransactionsRulesListRequestSchema)
  .output(TransactionsRulesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsRulesV1Remove = os
  .route({
    method: 'POST',
    path: '/beta/transactions/rules/v1/remove',
    tags: ['plaid'],
    summary: 'Remove transaction rule',
    description:
      'The `/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.',
  })
  .input(TransactionsRulesRemoveRequestSchema)
  .output(TransactionsRulesRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBetaTransactionsV1Enhance = os
  .route({
    method: 'POST',
    path: '/beta/transactions/v1/enhance',
    tags: ['plaid'],
    summary: 'enhance locally-held transaction data',
    description:
      'The `/beta/transactions/v1/enhance` endpoint enriches raw transaction data provided directly by clients.\n\nThe product is currently in beta.',
  })
  .input(TransactionsEnhanceGetRequestSchema)
  .output(TransactionsEnhanceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
