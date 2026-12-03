import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        include: v.optional(v.array(ProductIncludeEnumSchema)),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(StatusQuerySchema), ['active']),
        tax_category: v.optional(v.array(TaxCategoryQueryEnumSchema)),
        type: v.optional(CatalogTypeQueryEnumSchema),
      }),
    )
    .output(v.object({ data: v.array(ProductIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(ProductCreateSchema)
    .output(v.object({ data: ProductSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsProductId: t.procedure
    .input(
      v.object({ include: v.optional(v.array(ProductIncludeEnumSchema)), product_id: v.string() }),
    )
    .output(v.object({ data: ProductIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProductsProductId: t.procedure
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
        type: v.optional(CatalogTypeSchema, 'standard'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
