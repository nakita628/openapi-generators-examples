import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      zipcode: v.optional(v.string()),
      email: v.optional(v.string()),
      kwha: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      milliseconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      wh: v.optional(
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
  .input(v.object({ zipcode: v.optional(v.string()) }))
  .output(v.array(Tariffh0Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
