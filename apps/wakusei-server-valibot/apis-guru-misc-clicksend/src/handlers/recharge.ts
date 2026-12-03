import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        bank_name: v.pipe(
          v.string(),
          v.description("Your bank's name that issued the credit card."),
        ),
        cvc: v.pipe(v.number(), v.description('Your CVC digits.')),
        expiry_month: v.pipe(v.number(), v.description('Your credit card expiry month.')),
        expiry_year: v.optional(v.pipe(v.number(), v.description('Your credit card expiry year.'))),
        name: v.pipe(v.string(), v.description('Your name.')),
        number: v.optional(v.pipe(v.number(), v.description('Your credit card no.'))),
      }),
      v.metadata({
        examples: [
          {
            bank_name: 'Robotic Banking',
            cvc: '123',
            expiry_month: '05',
            expiry_year: '2016',
            name: 'Roland Robot',
            number: '5520000000000000',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRechargePackagesCountryCountry = os
  .route({
    method: 'GET',
    path: '/recharge/packages?country={country}',
    tags: ['Account Recharge'],
    summary: 'List of Packages',
  })
  .input(v.object({ country: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRechargePurchasePackageId = os
  .route({
    method: 'PUT',
    path: '/recharge/purchase/{package_id}',
    tags: ['Account Recharge'],
    summary: 'Purchase a Package',
  })
  .input(
    v.object({
      package_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .input(v.object({ transaction_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
