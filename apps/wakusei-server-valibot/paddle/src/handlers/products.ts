import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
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
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductIncludeEnumSchema),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(StatusQuerySchema),
            ),
            ['active'],
          ),
        ),
      ),
      tax_category: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TaxCategoryQueryEnumSchema),
        ),
      ),
      type: v.optional(CatalogTypeQueryEnumSchema),
    }),
  )
  .output(v.object({ data: v.array(ProductIncludesSchema), meta: PaginatedMetaSchema }))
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
  .output(v.object({ data: ProductSchema, meta: MetaSchema }))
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
    v.object({
      product_id: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductIncludeEnumSchema),
        ),
      ),
    }),
  )
  .output(v.object({ data: ProductIncludesSchema, meta: MetaSchema }))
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
    v.object({
      product_id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('Name of this product.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Short description for this product.'),
        ),
      ),
      type: v.optional(v.optional(CatalogTypeSchema, 'standard')),
      tax_category: v.optional(TaxCategorySchema),
      image_url: v.optional(
        v.pipe(
          v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
          v.description(
            'Image for this product. Included in the checkout and on some customer documents.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      status: v.optional(StatusSchema),
    }),
  )
  .output(v.object({ data: ProductSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
