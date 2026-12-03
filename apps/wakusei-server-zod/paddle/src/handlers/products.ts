import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductIncludeEnumSchema),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StatusQuerySchema),
            )
            .default(['active']),
        )
        .exactOptional(),
      tax_category: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaxCategoryQueryEnumSchema),
          ),
        )
        .exactOptional(),
      type: CatalogTypeQueryEnumSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ProductIncludesSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: ProductSchema, meta: MetaSchema }))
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
    z.object({
      product_id: z.string(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductIncludeEnumSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductIncludesSchema, meta: MetaSchema }))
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
    z.object({
      product_id: z.string(),
      name: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(200)
        .meta({ description: 'Name of this product.' })
        .exactOptional(),
      description: z
        .union([z.string(), z.null()])
        .meta({ description: 'Short description for this product.' })
        .exactOptional(),
      type: CatalogTypeSchema.default('standard').exactOptional(),
      tax_category: TaxCategorySchema.exactOptional(),
      image_url: z
        .union([ImageUrlSchema, z.null(), EmptyStringSchema])
        .meta({
          description:
            'Image for this product. Included in the checkout and on some customer documents.',
        })
        .exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      status: StatusSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
