import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(CategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidCategoriesV2: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), categories: z.array(CategoryDTOSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuid: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), categoryUuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationUuidCategoriesV2CategoryUuid: t.procedure
    .input(
      z.object({
        organizationUuid: z.uuid(),
        categoryUuid: z.uuid(),
        name: z
          .string()
          .regex(/\S|\S.*\S/)
          .min(1)
          .max(100),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidDiscounts: t.procedure
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(z.array(DiscountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidDiscounts: t.procedure
    .input(
      z.object({
        organizationUuid: z.uuid(),
        amount: PriceSchema.exactOptional(),
        description: z.string().min(0).max(128).exactOptional(),
        externalReference: z.string().min(0).max(128).exactOptional(),
        imageLookupKeys: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().min(0).max(64).exactOptional(),
        percentage: z.number().min(0).max(100).exactOptional(),
        uuid: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }))
    .output(DiscountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(
      z.object({
        organizationUuid: z.uuid(),
        discountUuid: z.uuid(),
        amount: PriceSchema.exactOptional(),
        description: z.string().min(0).max(128).exactOptional(),
        externalReference: z.string().min(0).max(128).exactOptional(),
        imageLookupKeys: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().min(0).max(64).exactOptional(),
        percentage: z.number().min(0).max(100).exactOptional(),
        uuid: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidDiscountsDiscountUuid: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImages: t.procedure
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(LibraryImagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImportStatus: t.procedure
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(ImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidImportStatusImportUuid: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), importUuid: z.uuid() }))
    .output(ImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidImportV2: t.procedure
    .input(
      z.object({ organizationUuid: z.uuid(), products: z.array(FullProductUpdateRequestSchema) }),
    )
    .output(ImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidLibrary: t.procedure
    .input(
      z.object({
        organizationUuid: z.uuid(),
        eventLogUuid: z.uuid().exactOptional(),
        limit: z.int32().min(1).max(500).default(500).exactOptional(),
        offset: z.string().exactOptional(),
        all: z.boolean().exactOptional(),
      }),
    )
    .output(LibraryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProducts: t.procedure
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(z.array(ProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidProducts: t.procedure
    .input(
      z.object({
        organizationUuid: z.uuid(),
        returnEntity: z.boolean().default(false).exactOptional(),
        categories: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        category: CategoryDTOSchema.exactOptional(),
        createWithDefaultTax: z.boolean().exactOptional(),
        description: z.string().min(0).max(1024).exactOptional(),
        externalReference: z.string().min(0).max(128).exactOptional(),
        imageLookupKeys: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        metadata: MetadataDTOSchema.exactOptional(),
        name: z.string().min(1).max(256),
        online: OnlinePropertiesSchema.exactOptional(),
        presentation: PresentationDTOSchema.exactOptional(),
        taxCode: z.string().exactOptional(),
        taxExempt: z.boolean().exactOptional(),
        taxRates: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unitName: z.string().min(0).max(32).exactOptional(),
        uuid: z.uuid(),
        variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
        variants: z.array(VariantDTOSchema).exactOptional(),
        vatPercentage: z.number().min(0).max(100).exactOptional(),
      }),
    )
    .output(ProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidProducts: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), uuid: z.array(z.uuid()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationUuidProductsOnlineSlug: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), productName: z.string().min(1).max(256) }))
    .output(SlugResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsOptions: t.procedure
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(z.array(VariantOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsV2: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), sort: z.boolean().exactOptional() }))
    .output(z.array(ProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsV2Count: t.procedure
    .input(z.object({ organizationUuid: z.uuid() }))
    .output(z.array(ProductCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationUuidProductsV2ProductUuid: t.procedure
    .input(
      z.object({
        organizationUuid: z.uuid(),
        productUuid: z.uuid(),
        categories: z
          .array(z.string())
          .min(0)
          .max(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        category: CategoryDTOSchema.exactOptional(),
        description: z.string().min(0).max(1024).exactOptional(),
        externalReference: z.string().exactOptional(),
        imageLookupKeys: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        metadata: MetadataDTOSchema.exactOptional(),
        name: z.string().min(1).max(256),
        online: OnlinePropertiesSchema.exactOptional(),
        presentation: PresentationDTOSchema.exactOptional(),
        taxCode: z.string().exactOptional(),
        taxExempt: z.boolean().exactOptional(),
        taxRates: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        unitName: z.string().exactOptional(),
        uuid: z.uuid(),
        variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
        variants: z.array(VariantDTOSchema).exactOptional(),
        vatPercentage: z.number().min(0).max(100).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationUuidProductsProductUuid: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }))
    .output(ProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationUuidProductsProductUuid: t.procedure
    .input(z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
