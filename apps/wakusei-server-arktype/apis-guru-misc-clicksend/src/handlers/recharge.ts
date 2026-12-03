import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRechargeCreditCard = os
  .route({
    method: 'GET',
    path: '/recharge/credit-card',
    tags: ['Account Recharge'],
    summary: 'Get Credit Card info',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRechargeCreditCard = os
  .route({
    method: 'PUT',
    path: '/recharge/credit-card',
    tags: ['Account Recharge'],
    summary: 'Update Credit Card info',
  })
  .input(
    type({
      bank_name: type('string').describe("Your bank's name that issued the credit card."),
      cvc: type('number').describe('Your CVC digits.'),
      expiry_month: type('number').describe('Your credit card expiry month.'),
      'expiry_year?': type('number').describe('Your credit card expiry year.'),
      name: type('string').describe('Your name.'),
      'number?': type('number').describe('Your credit card no.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRechargePackagesCountryCountry = os
  .route({
    method: 'GET',
    path: '/recharge/packages?country={country}',
    tags: ['Account Recharge'],
    summary: 'List of Packages',
  })
  .input(type({ country: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRechargePurchasePackageId = os
  .route({
    method: 'PUT',
    path: '/recharge/purchase/{package_id}',
    tags: ['Account Recharge'],
    summary: 'Purchase a Package',
  })
  .input(
    type({
      package_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRechargeTransactions = os
  .route({
    method: 'GET',
    path: '/recharge/transactions',
    tags: ['Account Recharge'],
    summary: 'Get Transactions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRechargeTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/recharge/transactions/{transaction_id}',
    tags: ['Account Recharge'],
    summary: 'Get a specific transaction',
  })
  .input(type({ transaction_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
