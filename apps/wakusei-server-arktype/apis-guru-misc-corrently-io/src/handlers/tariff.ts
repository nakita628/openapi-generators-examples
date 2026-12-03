import { os } from '@orpc/server'
import { type } from 'arktype'
import { Componentsh0Schema, Tariffh0Schema } from '../components'

export const getTariffComponents = os
  .route({
    method: 'GET',
    path: '/tariff/components',
    tags: ['Tariff (Price API)'],
    summary: 'Energy Tariff price components',
    description:
      'Provides insides into the different cost components of energy for a private household.\nSample Request: https://api.corrently.io/v2.0/tariff/components?email=demo%40corrently.io&zip=69168&kwha=3300\n',
    successDescription: 'Success',
  })
  .input(
    type({
      'zipcode?': type('string'),
      'email?': type('string'),
      'kwha?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'milliseconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wh?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(Componentsh0Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTariffSlph0 = os
  .route({
    method: 'GET',
    path: '/tariff/slph0',
    tags: ['Tariff (Price API)'],
    summary: 'Energy Tariff information',
    description:
      'Provides pricing data for private households with standard load profiles (Standardlastprofil H0).\n',
    successDescription: 'Success',
  })
  .input(type({ 'zipcode?': type('string') }))
  .output(type(Tariffh0Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
