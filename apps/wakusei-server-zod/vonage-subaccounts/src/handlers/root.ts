import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      api_key: z.string(),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
      subaccount: z.string().exactOptional(),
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
    z.object({
      api_key: z.string(),
      amount: z.number().meta({ examples: ['123.45'] }),
      from: z.string().meta({ examples: ['7c9738e6'] }),
      reference: z
        .string()
        .meta({ examples: ['This gets added to the audit log'] })
        .exactOptional(),
      to: z.string().meta({ examples: ['ad6dc56f'] }),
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
    z.object({
      api_key: z.string(),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
      subaccount: z.string().exactOptional(),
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
    z.object({
      api_key: z.string(),
      amount: z.number().meta({ examples: ['123.45'] }),
      from: z.string().meta({ examples: ['7c9738e6'] }),
      reference: z
        .string()
        .meta({ examples: ['This gets added to the audit log'] })
        .exactOptional(),
      to: z.string().meta({ examples: ['ad6dc56f'] }),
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
  .input(z.object({ api_key: z.string() }))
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
    z.object({
      api_key: z.string(),
      name: z
        .string()
        .max(80)
        .meta({ examples: ['Subaccount department A'] }),
      secret: z
        .string()
        .meta({ examples: ['Password123'] })
        .exactOptional(),
      use_primary_account_balance: z
        .boolean()
        .default(true)
        .meta({ examples: [false] })
        .exactOptional(),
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
  .input(z.object({ api_key: z.string(), subaccount_key: z.string() }))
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
    z.object({
      api_key: z.string(),
      subaccount_key: z.string(),
      name: z
        .string()
        .meta({ examples: ['Subaccount department B'] })
        .exactOptional(),
      suspended: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      use_primary_account_balance: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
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
    z.object({
      api_key: z.string(),
      country: z
        .string()
        .meta({ examples: ['GB'] })
        .exactOptional(),
      from: z
        .string()
        .meta({ examples: ['7c9738e6'] })
        .exactOptional(),
      number: z
        .number()
        .meta({ examples: ['23507703696'] })
        .exactOptional(),
      to: z
        .string()
        .meta({ examples: ['ad6dc56f'] })
        .exactOptional(),
    }),
  )
  .output(TransferNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
