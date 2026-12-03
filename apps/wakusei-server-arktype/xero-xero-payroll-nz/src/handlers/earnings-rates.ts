import { os } from '@orpc/server'
import { type } from 'arktype'
import { EarningsRateObjectSchema, EarningsRateSchema, EarningsRatesSchema } from '../components'

export const getEarningsRates = os
  .route({
    method: 'GET',
    path: '/EarningsRates',
    tags: ['PayrollNz'],
    summary: 'Retrieves earnings rates',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EarningsRatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEarningsRates = os
  .route({
    method: 'POST',
    path: '/EarningsRates',
    tags: ['PayrollNz'],
    summary: 'Creates a new earnings rate',
    successDescription: 'search results matching criteria',
  })
  .input(EarningsRateSchema)
  .output(EarningsRateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEarningsRatesEarningsRateID = os
  .route({
    method: 'GET',
    path: '/EarningsRates/{EarningsRateID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ EarningsRateID: type('string.uuid') }))
  .output(EarningsRateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
