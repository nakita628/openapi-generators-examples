import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TaxRateProductCountResponseSchema,
  TaxRateSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

export const getV1Taxes = os
  .route({
    method: 'GET',
    path: '/v1/taxes',
    tags: ['taxes'],
    summary: 'Get all available tax rates',
    successDescription: 'List of tax rates',
  })
  .output(v.array(TaxRatesResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Taxes = os
  .route({
    method: 'POST',
    path: '/v1/taxes',
    tags: ['taxes'],
    summary: 'Create new tax rates',
    successStatus: 201,
    successDescription: 'Tax rates created',
  })
  .input(TaxRatesCreateRequestSchema)
  .output(TaxRatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxesCount = os
  .route({
    method: 'GET',
    path: '/v1/taxes/count',
    tags: ['taxes'],
    summary: 'Get all tax rates and a count of products associated with each',
    successDescription: 'Count of products for each tax rate',
  })
  .output(TaxRateProductCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxesSettings = os
  .route({
    method: 'GET',
    path: '/v1/taxes/settings',
    tags: ['taxes'],
    summary: 'Get the organization tax settings ',
    successDescription: 'Tax settings',
  })
  .output(TaxSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TaxesSettings = os
  .route({
    method: 'PUT',
    path: '/v1/taxes/settings',
    tags: ['taxes'],
    summary: 'Update the organization tax settings',
    successDescription: 'Updated tax settings',
  })
  .input(TaxSettingsUpdateRequestSchema)
  .output(TaxSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxesTaxRateUuid = os
  .route({
    method: 'GET',
    path: '/v1/taxes/{taxRateUuid}',
    tags: ['taxes'],
    summary: 'Get a single tax rate',
    successDescription: 'Single tax rate',
  })
  .input(
    v.object({
      taxRateUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(TaxRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TaxesTaxRateUuid = os
  .route({
    method: 'PUT',
    path: '/v1/taxes/{taxRateUuid}',
    tags: ['taxes'],
    summary: 'Update a single tax rate',
    successDescription: 'Updated tax rate',
  })
  .input(
    v.object({
      taxRateUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      default: v.optional(v.boolean()),
      label: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
      percentage: v.optional(v.pipe(v.number(), v.maxValue(100))),
    }),
  )
  .output(TaxRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TaxesTaxRateUuid = os
  .route({
    method: 'DELETE',
    path: '/v1/taxes/{taxRateUuid}',
    tags: ['taxes'],
    summary: 'Delete a single tax rate',
    successStatus: 204,
    successDescription: 'Tax rate deleted',
  })
  .input(
    v.object({
      taxRateUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
