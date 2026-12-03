import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ code: type('string') }))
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
  .input(type({ code: type('string'), tax: TaxBaseInputSchema }))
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
  .input(type({ code: type('string') }))
  .output(TaxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
