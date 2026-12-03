import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        include: z.array(ProductIncludeEnumSchema).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(StatusQuerySchema).default(['active']).exactOptional(),
        tax_category: z.array(TaxCategoryQueryEnumSchema).exactOptional(),
        type: CatalogTypeQueryEnumSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProductIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(ProductCreateSchema)
    .output(z.object({ data: ProductSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsProductId: t.procedure
    .input(
      z.object({
        include: z.array(ProductIncludeEnumSchema).exactOptional(),
        product_id: z.string(),
      }),
    )
    .output(z.object({ data: ProductIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProductsProductId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
