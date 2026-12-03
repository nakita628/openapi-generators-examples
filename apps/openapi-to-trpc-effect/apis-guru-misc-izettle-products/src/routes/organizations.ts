import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CategoryDTOSchema,
  CategoryResponseSchema,
  DiscountResponseSchema,
  FullProductUpdateRequestSchema,
  ImportResponseSchema,
  LibraryImagesResponseSchema,
  LibraryResponseSchema,
  MetadataDTOSchema,
  OnlinePropertiesSchema,
  PresentationDTOSchema,
  PriceSchema,
  ProductCountResponseSchema,
  ProductResponseSchema,
  SlugResponseSchema,
  VariantDTOSchema,
  VariantOptionDefinitionsSchema,
  VariantOptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrganizationUuidCategoriesV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidCategoriesV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categories: Schema.Array(CategoryDTOSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categoryUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationUuidCategoriesV2CategoryUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          categoryUuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.isPattern(/\S|\S.*\S/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidDiscounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DiscountResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidDiscounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          amount: Schema.optionalKey(PriceSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          externalReference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
          ),
          uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiscountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
          amount: Schema.optionalKey(PriceSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          externalReference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          percentage: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
          ),
          uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          discountUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibraryImagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImportStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImportStatusImportUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          importUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidImportV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          products: Schema.Array(FullProductUpdateRequestSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidLibrary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          eventLogUuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
          offset: Schema.optionalKey(Schema.String),
          all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibraryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          returnEntity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          categories: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          category: Schema.optionalKey(CategoryDTOSchema),
          createWithDefaultTax: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          externalReference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          metadata: Schema.optionalKey(MetadataDTOSchema),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          online: Schema.optionalKey(OnlinePropertiesSchema),
          presentation: Schema.optionalKey(PresentationDTOSchema),
          taxCode: Schema.optionalKey(Schema.String),
          taxExempt: Schema.optionalKey(Schema.Boolean),
          taxRates: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
          unitName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          uuid: Schema.String.check(Schema.isUUID()),
          variantOptionDefinitions: Schema.optionalKey(VariantOptionDefinitionsSchema),
          variants: Schema.optionalKey(Schema.Array(VariantDTOSchema)),
          vatPercentage: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          uuid: Schema.Array(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidProductsOnlineSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SlugResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VariantOptionsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          sort: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsV2Count: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductCountResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationUuidProductsV2ProductUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
          categories: Schema.optionalKey(
            Schema.Array(Schema.String).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(1),
              Schema.isUnique(),
            ),
          ),
          category: Schema.optionalKey(CategoryDTOSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          externalReference: Schema.optionalKey(Schema.String),
          imageLookupKeys: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          metadata: Schema.optionalKey(MetadataDTOSchema),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          online: Schema.optionalKey(OnlinePropertiesSchema),
          presentation: Schema.optionalKey(PresentationDTOSchema),
          taxCode: Schema.optionalKey(Schema.String),
          taxExempt: Schema.optionalKey(Schema.Boolean),
          taxRates: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
          unitName: Schema.optionalKey(Schema.String),
          uuid: Schema.String.check(Schema.isUUID()),
          variantOptionDefinitions: Schema.optionalKey(VariantOptionDefinitionsSchema),
          variants: Schema.optionalKey(Schema.Array(VariantDTOSchema)),
          vatPercentage: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsProductUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidProductsProductUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationUuid: Schema.String.check(Schema.isUUID()),
          productUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
