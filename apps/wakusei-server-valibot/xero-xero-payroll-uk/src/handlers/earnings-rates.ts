import { os } from '@orpc/server'
import * as v from 'valibot'
import { EarningsRateObjectSchema, EarningsRateSchema, EarningsRatesSchema } from '../components'

export const getEarningsRates = os
  .route({
    method: 'GET',
    path: '/EarningsRates',
    tags: ['PayrollUk'],
    summary: 'Retrieves earnings rates',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(EarningsRatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEarningsRates = os
  .route({
    method: 'POST',
    path: '/EarningsRates',
    tags: ['PayrollUk'],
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
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      EarningsRateID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EarningsRateObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
