import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      comment: v.optional(v.string()),
      currency: CurrencySchema,
      general_ledger_number: v.optional(v.string()),
      general_ledger_taxcode: v.optional(v.string()),
      name: v.string(),
      net_unit_price: v.optional(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      unit: v.string(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
