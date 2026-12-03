import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          include: Schema.optionalKey(Schema.Array(ProductIncludeEnumSchema)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(StatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
          tax_category: Schema.optionalKey(Schema.Array(TaxCategoryQueryEnumSchema)),
          type: Schema.optionalKey(CatalogTypeQueryEnumSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(ProductIncludesSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(Schema.toStandardSchemaV1(ProductCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ProductSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(ProductIncludeEnumSchema)),
          product_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: ProductIncludesSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Name of this product.' }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Short description for this product.',
            }),
          ),
          type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
          tax_category: Schema.optionalKey(TaxCategorySchema),
          image_url: Schema.optionalKey(
            Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
              description:
                'Image for this product. Included in the checkout and on some customer documents.',
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          status: Schema.optionalKey(StatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ProductSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
