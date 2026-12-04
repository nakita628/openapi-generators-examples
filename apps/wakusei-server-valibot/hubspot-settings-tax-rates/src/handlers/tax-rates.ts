import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      active: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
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
  .input(v.object({ taxRateGroupId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(PublicTaxRateGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
