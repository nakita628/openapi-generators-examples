import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BalanceTransferRequestSchema,
  BalanceTransferResponseSchema,
  CompanyBalancesSchema,
  MerchantBalanceSchema,
} from './components'

export const contract = {
  getBalanceOverviewCompaniesCompanyAccountCodeBalances: oc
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
    .output(CompanyBalancesSchema),
  getBalanceOverviewMerchantsMerchantAccountCodeBalances: oc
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
    .output(MerchantBalanceSchema),
  postBalanceTransfers: oc
    .route({
      method: 'POST',
      path: '/balanceTransfers',
      tags: ['Balance transfers'],
      summary: 'Performs a balance transfer',
      description:
        'Performs a balance transfer between merchant accounts. The following conditions must be met before you can successfully transfer balances:\n* The source and destination merchant accounts must be under the same company account and legal entity.\n* The source merchant account must have sufficient funds.\n* The source and destination merchant accounts must have at least one common processing currency.\\n\\n\nWhen sending multiple API requests with the same source and destination merchant accounts, send the requests sequentially and *not* in parallel. Some requests may not be processed if the requests are sent in parallel.\n',
      successDescription: 'OK - The request has succeeded.',
    })
    .input(BalanceTransferRequestSchema)
    .output(BalanceTransferResponseSchema),
}
