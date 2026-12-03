import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ EarningsRateID: z.uuid() }))
  .output(EarningsRateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
