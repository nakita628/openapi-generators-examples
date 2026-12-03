import { os } from '@orpc/server'
import * as z from 'zod'
import { ProductCollectionSchema, ProductRequestPOSTSchema, ProductSchema } from '../components'

export const getV1CatalogsProducts = os
  .route({
    method: 'GET',
    path: '/v1/catalogs/products',
    tags: ['products'],
    summary: 'List products',
    description: 'Lists products.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists products with details.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20),
        )
        .default(10)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      total_required: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ProductCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CatalogsProducts = os
  .route({
    method: 'POST',
    path: '/v1/catalogs/products',
    tags: ['products'],
    summary: 'Create product',
    description: 'Creates a product.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows product details.',
  })
  .input(ProductRequestPOSTSchema)
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CatalogsProductsProductId = os
  .route({
    method: 'GET',
    path: '/v1/catalogs/products/{product_id}',
    tags: ['products'],
    summary: 'Show product details',
    description: 'Shows details for a product, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows product details.',
  })
  .input(z.object({ product_id: z.string() }))
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1CatalogsProductsProductId = os
  .route({
    method: 'PATCH',
    path: '/v1/catalogs/products/{product_id}',
    tags: ['products'],
    summary: 'Update product',
    description:
      'Updates a product, by ID. You can patch these attributes and objects:<table><thead><tr><th>Attribute or object</th><th>Operations</th></tr></thead><tbody><tr><td><code>description</code></td><td>add, replace, remove</td></tr><tr><td><code>category</code></td><td>add, replace, remove</td></tr><tr><td><code>image_url</code></td><td>add, replace, remove</td></tr><tr><td><code>home_url</code></td><td>add, replace, remove</td></tr></tbody></table>',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(z.object({ product_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
