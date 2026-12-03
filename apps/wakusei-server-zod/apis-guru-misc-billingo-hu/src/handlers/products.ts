import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comment: z.string().exactOptional(),
      currency: CurrencySchema,
      general_ledger_number: z.string().exactOptional(),
      general_ledger_taxcode: z.string().exactOptional(),
      name: z.string(),
      net_unit_price: z.float32().exactOptional(),
      unit: z.string(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
