import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListBalanceTransfersResponseSchema,
  ListCreditTransfersResponseSchema,
  SubaccountCreateResponseSchema,
  SubaccountResponseSchema,
  SubaccountsAllResponseSchema,
  TransferBalanceResponseSchema,
  TransferCreditResponseSchema,
  TransferNumberResponseSchema,
} from '../components'

export const getApiKeyBalanceTransfers = os
  .route({
    method: 'GET',
    path: '/{api_key}/balance-transfers',
    tags: ['Transfers'],
    summary: 'Retrieve list of balance transfers',
    description:
      'Retrieve a list of balance transfers that have taken place for a primary account within a specified time period.\n',
    successDescription: 'List balance transfers response',
  })
  .input(
    v.object({
      api_key: v.string(),
      start_date: v.string(),
      end_date: v.optional(v.string()),
      subaccount: v.optional(v.string()),
    }),
  )
  .output(ListBalanceTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyBalanceTransfers = os
  .route({
    method: 'POST',
    path: '/{api_key}/balance-transfers',
    tags: ['Transfers'],
    summary: 'Transfer balance',
    description:
      'Transfer balance between a primary account and one of its subaccounts. Note that balance_available_for_transfer = |account_balance - credit_limit| of the source account.\n',
    successDescription: 'Balance transfer response',
  })
  .input(
    v.object({
      api_key: v.string(),
      amount: v.pipe(v.number(), v.metadata({ examples: ['123.45'] })),
      from: v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] })),
      reference: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['This gets added to the audit log'] })),
      ),
      to: v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] })),
    }),
  )
  .output(TransferBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeyCreditTransfers = os
  .route({
    method: 'GET',
    path: '/{api_key}/credit-transfers',
    tags: ['Transfers'],
    summary: 'Retrieve list of credit transfers',
    description:
      'Retrieve a list of credit transfers that have taken place for a primary account within a specified time period.\n',
    successDescription: 'List credit transfers response',
  })
  .input(
    v.object({
      api_key: v.string(),
      start_date: v.string(),
      end_date: v.optional(v.string()),
      subaccount: v.optional(v.string()),
    }),
  )
  .output(ListCreditTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyCreditTransfers = os
  .route({
    method: 'POST',
    path: '/{api_key}/credit-transfers',
    tags: ['Transfers'],
    summary: 'Transfer credit',
    description: 'Transfer credit limit between a primary account and one of its subaccounts.\n',
    successDescription: 'Credit transfer response',
  })
  .input(
    v.object({
      api_key: v.string(),
      amount: v.pipe(v.number(), v.metadata({ examples: ['123.45'] })),
      from: v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] })),
      reference: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['This gets added to the audit log'] })),
      ),
      to: v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] })),
    }),
  )
  .output(TransferCreditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeySubaccounts = os
  .route({
    method: 'GET',
    path: '/{api_key}/subaccounts',
    tags: ['Subaccount Management'],
    summary: 'Retrieve list of subaccounts',
    description: 'Get the information of all the subaccounts owned by the primary account.\n',
    successDescription: 'Subaccounts response',
  })
  .input(v.object({ api_key: v.string() }))
  .output(SubaccountsAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeySubaccounts = os
  .route({
    method: 'POST',
    path: '/{api_key}/subaccounts',
    tags: ['Subaccount Management'],
    summary: 'Create subaccount',
    description: 'Create a subaccount for a given primary account.\n',
    successDescription: 'Subaccount response',
  })
  .input(
    v.object({
      api_key: v.string(),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(80)),
        v.metadata({ examples: ['Subaccount department A'] }),
      ),
      secret: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Password123'] }))),
      use_primary_account_balance: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [false] })),
      ),
    }),
  )
  .output(SubaccountCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeySubaccountsSubaccountKey = os
  .route({
    method: 'GET',
    path: '/{api_key}/subaccounts/{subaccount_key}',
    tags: ['Subaccount Management'],
    summary: 'Retrieve a subaccount',
    description: 'Get the information of a subaccount specified with its API key.\n',
    successDescription: 'Subaccount response',
  })
  .input(v.object({ api_key: v.string(), subaccount_key: v.string() }))
  .output(SubaccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeySubaccountsSubaccountKey = os
  .route({
    method: 'PATCH',
    path: '/{api_key}/subaccounts/{subaccount_key}',
    tags: ['Subaccount Management'],
    summary: 'Modify a subaccount',
    description: 'Change one or more properties of a subaccount.\n',
    successDescription: 'Subaccount response',
  })
  .input(
    v.object({
      api_key: v.string(),
      subaccount_key: v.string(),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Subaccount department B'] }))),
      suspended: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      use_primary_account_balance: v.optional(
        v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      ),
    }),
  )
  .output(SubaccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyTransferNumber = os
  .route({
    method: 'POST',
    path: '/{api_key}/transfer-number',
    tags: ['Transfers'],
    summary: 'Transfer number',
    description: 'Transfer number from one account to another.\n',
    successDescription: 'Number transfer response',
  })
  .input(
    v.object({
      api_key: v.string(),
      country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['GB'] }))),
      from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7c9738e6'] }))),
      number: v.optional(v.pipe(v.number(), v.metadata({ examples: ['23507703696'] }))),
      to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ad6dc56f'] }))),
    }),
  )
  .output(TransferNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
