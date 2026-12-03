import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogTypeQueryEnumSchema,
  CatalogTypeSchema,
  CustomDataSchema,
  EmptyStringSchema,
  ImageUrlSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ProductCreateSchema,
  ProductIncludeEnumSchema,
  ProductIncludesSchema,
  ProductSchema,
  StatusQuerySchema,
  StatusSchema,
  TaxCategoryQueryEnumSchema,
  TaxCategorySchema,
} from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Products'],
    summary: 'List products',
    description:
      'Returns a paginated list of products. Use the query parameters to page through results.\n\nBy default, Paddle returns products that are `active`. Use the `status` query parameter to return products that are archived.\n\nUse the `include` parameter to include related price entities in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProductIncludeEnumSchema).array(),
        ),
      ),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
      ),
      'tax_category?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TaxCategoryQueryEnumSchema).array(),
        ),
      ),
      'type?': CatalogTypeQueryEnumSchema,
    }),
  )
  .output(type({ data: type(ProductIncludesSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProducts = os
  .route({
    method: 'POST',
    path: '/products',
    tags: ['Products'],
    summary: 'Create a product',
    description:
      "Creates a new product.\n\nPaddle does not upload product images to a CDN. For `image_url`, you should host images on an HTTPS server that's publicly accessible. We recommend using square images (`1:1` ratio).\n\nIf successful, your response includes a copy of the new product entity.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(ProductCreateSchema)
  .output(type({ data: ProductSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsProductId = os
  .route({
    method: 'GET',
    path: '/products/{product_id}',
    tags: ['Products'],
    summary: 'Get a product',
    description:
      'Returns a product using its ID.\n\nUse the `include` parameter to include related price entities in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      product_id: type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProductIncludeEnumSchema).array(),
        ),
      ),
    }),
  )
  .output(type({ data: ProductIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProductsProductId = os
  .route({
    method: 'PATCH',
    path: '/products/{product_id}',
    tags: ['Products'],
    summary: 'Update a product',
    description:
      "Updates a product using its ID.\n\nPaddle does not upload product images to a CDN. For `image_url`, you should host images on an HTTPS server that's publicly accessible. We recommend using square images (`1:1` ratio).\n\nIf successful, your response includes a copy of the updated product entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      product_id: type('string'),
      'name?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('Name of this product.'),
      'description?': type('string | null').describe('Short description for this product.'),
      'type?': CatalogTypeSchema,
      'tax_category?': TaxCategorySchema,
      'image_url?': type(type(ImageUrlSchema).or('null'))
        .or(EmptyStringSchema)
        .describe(
          'Image for this product. Included in the checkout and on some customer documents.',
        ),
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
      'status?': StatusSchema,
    }),
  )
  .output(type({ data: ProductSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
