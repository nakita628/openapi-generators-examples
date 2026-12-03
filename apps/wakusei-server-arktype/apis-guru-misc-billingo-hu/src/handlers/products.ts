import { os } from '@orpc/server'
import { type } from 'arktype'
import { CurrencySchema, ProductListSchema, ProductSchema, VatSchema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Product'],
    summary: 'List all product',
    description:
      'Returns a list of your products. The partners are returned sorted by creation date, with the most recent partners appearing first.',
    successDescription: 'Success response',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(ProductListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProducts = os
  .route({
    method: 'POST',
    path: '/products',
    tags: ['Product'],
    summary: 'Create a product',
    description: 'Create a new product. Returns a product object if the create is succeded.',
    successStatus: 201,
    successDescription: 'Product created successfully.',
  })
  .input(ProductSchema)
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsId = os
  .route({
    method: 'GET',
    path: '/products/{id}',
    tags: ['Product'],
    summary: 'Retrieve a product',
    description: 'Retrieves the details of an existing product.',
    successDescription: 'Success response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProductsId = os
  .route({
    method: 'PUT',
    path: '/products/{id}',
    tags: ['Product'],
    summary: 'Update a product',
    description: 'Update an existing product. Returns a product object if the update is succeded.',
    successDescription: 'Product updated successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comment?': type('string'),
      currency: CurrencySchema,
      'general_ledger_number?': type('string'),
      'general_ledger_taxcode?': type('string'),
      name: type('string'),
      'net_unit_price?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      unit: type('string'),
      vat: VatSchema,
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProductsId = os
  .route({
    method: 'DELETE',
    path: '/products/{id}',
    tags: ['Product'],
    summary: 'Delete a product',
    description: 'Delete an existing product.',
    successStatus: 204,
    successDescription: 'Product deleted successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
