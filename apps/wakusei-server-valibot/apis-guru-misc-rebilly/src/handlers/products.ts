import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Products'],
    summary: 'Retrieve a list of products',
    description: 'Retrieve a list of products.\n',
    successDescription: 'A list of products was retrieved successfully.',
  })
  .input(
    v.object({
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(ProductSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProducts = os
  .route({
    method: 'POST',
    path: '/products',
    tags: ['Products'],
    summary: 'Create a Product',
    description: 'Create a Product.\n',
    successStatus: 201,
    successDescription: 'Product was created.',
  })
  .input(ProductSchema)
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsId = os
  .route({
    method: 'GET',
    path: '/products/{id}',
    tags: ['Products'],
    summary: 'Retrieve a product',
    description: 'Retrieve a product with specified identifier string.\n',
    successDescription: 'Product was retrieved successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProductsId = os
  .route({
    method: 'PUT',
    path: '/products/{id}',
    tags: ['Products'],
    summary: 'Create a product with predefined ID',
    description: 'Create a product with predefined identifier string.\n',
    successDescription: 'Product was updated.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProductsId = os
  .route({
    method: 'DELETE',
    path: '/products/{id}',
    tags: ['Products'],
    summary: 'Delete a product',
    description: 'Delete a product with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Product was deleted.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
