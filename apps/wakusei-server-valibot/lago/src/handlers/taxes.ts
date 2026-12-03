import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TaxBaseInputSchema,
  TaxCreateInputSchema,
  TaxSchema,
  TaxesPaginatedSchema,
} from '../components'

export const getTaxes = os
  .route({
    method: 'GET',
    path: '/taxes',
    tags: ['taxes'],
    summary: 'List all taxes',
    description:
      'This endpoint retrieves all existing taxes representing a customizable tax rate applicable to either a billing entity or a specific customer.',
    successDescription: 'Taxes',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
    }),
  )
  .output(TaxesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaxes = os
  .route({
    method: 'POST',
    path: '/taxes',
    tags: ['taxes'],
    summary: 'Create a tax',
    description:
      'This endpoint creates a new tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
    successDescription: 'Tax created',
  })
  .input(TaxCreateInputSchema)
  .output(TaxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxesCode = os
  .route({
    method: 'GET',
    path: '/taxes/{code}',
    tags: ['taxes'],
    summary: 'Retrieve a tax',
    description:
      'This endpoint retrieves an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer. The tax is identified by its unique code.',
    successDescription: 'Tax',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }))
  .output(TaxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTaxesCode = os
  .route({
    method: 'PUT',
    path: '/taxes/{code}',
    tags: ['taxes'],
    summary: 'Update a tax',
    description:
      'This endpoint updates an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
    successDescription: 'Tax updated',
  })
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })),
      tax: TaxBaseInputSchema,
    }),
  )
  .output(TaxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTaxesCode = os
  .route({
    method: 'DELETE',
    path: '/taxes/{code}',
    tags: ['taxes'],
    summary: 'Delete a tax',
    description: 'This endpoint is used to delete a tax.',
    successDescription: 'Tax deleted',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }))
  .output(TaxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
