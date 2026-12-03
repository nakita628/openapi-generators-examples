import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      zipcode: z.string().exactOptional(),
      email: z.string().exactOptional(),
      kwha: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      milliseconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      wh: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ zipcode: z.string().exactOptional() }))
  .output(z.array(Tariffh0Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
