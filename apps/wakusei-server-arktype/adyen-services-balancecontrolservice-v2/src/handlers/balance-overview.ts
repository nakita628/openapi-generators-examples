import { os } from '@orpc/server'
import { type } from 'arktype'
import { CompanyBalancesSchema, MerchantBalanceSchema } from '../components'

export const getBalanceOverviewCompaniesCompanyAccountCodeBalances = os
  .route({
    method: 'GET',
    path: '/balanceOverview/companies/{companyAccountCode}/balances',
    tags: ['Balances overview'],
    summary: 'View the available balances for all merchant accounts under your company.',
    description:
      'Returns an array with details about the balances available for all merchant accounts under your company account. For each merchant account, the response returns the following:\n\n\n* **Available funds**: The funds in the merchant account that have been settled and are available for use.\n\n\n* **Pending balance**: The funds in the merchant account that have not been settled yet.\n\n\n* **Next payout amount**: The amount that will be settled to your bank account with the next payout.\n\n\n* **Reserve**: The available amount to cover refunds, payouts, chargebacks, and other operational expenses that cannot be covered by your in-process funds.\n\n\n* **Deposit**: The amount withheld by Adyen to cover potential losses and liabilities due to payment processing.\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      companyAccountCode: type('string'),
      currency: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(CompanyBalancesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBalanceOverviewMerchantsMerchantAccountCodeBalances = os
  .route({
    method: 'GET',
    path: '/balanceOverview/merchants/{merchantAccountCode}/balances',
    tags: ['Balances overview'],
    summary: 'View all balances available for your merchant account.',
    description:
      'Returns an overview of the different balances available for the merchant account. This includes details about the following:\n\n\n* **Available funds**: The funds in the merchant account that have been settled and are available for use.\n\n\n* **Pending balance**: The funds in the merchant account that have not been settled yet.\n\n\n* **Next payout amount**: The amount that will be settled to your bank account with the next payout.\n\n\n* **Reserve**: The available amount to cover refunds, payouts, chargebacks, and other operational expenses that cannot be covered by your in-process funds.\n\n\n* **Deposit**: The amount withheld by Adyen to cover potential losses and liabilities due to payment processing.\n',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    type({
      merchantAccountCode: type('string'),
      currency: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(MerchantBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
