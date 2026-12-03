import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      api_key: type('string'),
      start_date: type('string'),
      'end_date?': type('string'),
      'subaccount?': type('string'),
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
    type({
      api_key: type('string'),
      amount: type('number'),
      from: type('string'),
      'reference?': type('string'),
      to: type('string'),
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
    type({
      api_key: type('string'),
      start_date: type('string'),
      'end_date?': type('string'),
      'subaccount?': type('string'),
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
    type({
      api_key: type('string'),
      amount: type('number'),
      from: type('string'),
      'reference?': type('string'),
      to: type('string'),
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
  .input(type({ api_key: type('string') }))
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
    type({
      api_key: type('string'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
      ),
      'secret?': type('string'),
      'use_primary_account_balance?': type('boolean'),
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
  .input(type({ api_key: type('string'), subaccount_key: type('string') }))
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
    type({
      api_key: type('string'),
      subaccount_key: type('string'),
      'name?': type('string'),
      'suspended?': type('boolean'),
      'use_primary_account_balance?': type('boolean'),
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
    type({
      api_key: type('string'),
      'country?': type('string'),
      'from?': type('string'),
      'number?': type('number'),
      'to?': type('string'),
    }),
  )
  .output(TransferNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
