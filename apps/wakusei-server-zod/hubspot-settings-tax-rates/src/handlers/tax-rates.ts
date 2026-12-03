import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicTaxRateGroupForwardPagingSchema,
  PublicTaxRateGroupSchema,
} from '../components'

export const getTaxRates202609TaxRates = os
  .route({
    method: 'GET',
    path: '/tax-rates/2026-09/tax-rates',
    tags: ['Basic'],
    summary: 'Get all tax rates',
    description:
      'Retrieve a paginated list of all tax rates set up in the account tax rate library',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      active: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicTaxRateGroupForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxRates202609TaxRatesTaxRateGroupId = os
  .route({
    method: 'GET',
    path: '/tax-rates/2026-09/tax-rates/{taxRateGroupId}',
    tags: ['Basic'],
    summary: 'Get a specific tax rate',
    description: 'Retrieve a specific tax rate by its `taxRateGroupId`.',
    successDescription: 'successful operation',
  })
  .input(z.object({ taxRateGroupId: z.string().meta({ examples: [null] }) }))
  .output(PublicTaxRateGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
