import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      total_required: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(v.object({ product_id: v.string() }))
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
  .input(v.object({ product_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
