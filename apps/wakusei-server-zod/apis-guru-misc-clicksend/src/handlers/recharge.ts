import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        bank_name: z
          .string()
          .meta({ description: "Your bank's name that issued the credit card." }),
        cvc: z.number().meta({ description: 'Your CVC digits.' }),
        expiry_month: z.number().meta({ description: 'Your credit card expiry month.' }),
        expiry_year: z
          .number()
          .meta({ description: 'Your credit card expiry year.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Your name.' }),
        number: z.number().meta({ description: 'Your credit card no.' }).exactOptional(),
      })
      .meta({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRechargePackagesCountryCountry = os
  .route({
    method: 'GET',
    path: '/recharge/packages?country={country}',
    tags: ['Account Recharge'],
    summary: 'List of Packages',
  })
  .input(z.object({ country: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRechargePurchasePackageId = os
  .route({
    method: 'PUT',
    path: '/recharge/purchase/{package_id}',
    tags: ['Account Recharge'],
    summary: 'Purchase a Package',
  })
  .input(
    z.object({
      package_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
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
  .input(z.object({ transaction_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
