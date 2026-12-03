import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100000'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ product_id: type('string') }))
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
  .input(type({ product_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
