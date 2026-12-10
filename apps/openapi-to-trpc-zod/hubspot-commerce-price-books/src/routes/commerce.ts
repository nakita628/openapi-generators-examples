import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchResponsePriceBookItemResponseSchema,
  BatchResponseSimplePublicObjectIdWithErrorsSchema,
  CollectionResponsePriceBookItemResponseForwardPagingSchema,
  CollectionResponsePriceBookResponseForwardPagingSchema,
  PriceBookAddProductRequestSchema,
  PriceBookCreateRequestSchema,
  PriceBookItemBatchUpdateInputSchema,
  PriceBookItemResponseSchema,
  PriceBookResponseSchema,
  PriceBookValidateResponseSchema,
  PricingUpdateRequestSchema,
  SimplePublicObjectIdSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePriceBooks202609PriceBooks: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePriceBookResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooks: t.procedure
    .input(PriceBookCreateRequestSchema)
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PriceBookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        customProperties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'An object representing the description of the price book to be updated.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'An object representing the name of the price book to be updated.',
            examples: [null],
          })
          .exactOptional(),
        supportedCurrencies: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the currencies supported by the price book.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdActivate: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdDeactivate: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePriceBookItemResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        productId: z
          .string()
          .meta({
            description:
              'The unique identifier of the product to be added to the price book. It is a string and is required.',
            examples: [null],
          }),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchive: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        inputs: z
          .array(SimplePublicObjectIdSchema)
          .meta({
            description:
              'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSimplePublicObjectIdWithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreate: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        inputs: z
          .array(PriceBookAddProductRequestSchema)
          .meta({
            description:
              'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdate: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        inputs: z
          .array(PriceBookItemBatchUpdateInputSchema)
          .meta({
            description:
              'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        priceBookItemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        priceBookItemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        priceBookItemId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        billingFrequency: z
          .enum([
            'ANNUALLY',
            'BIWEEKLY',
            'MONTHLY',
            'PER_FIVE_YEARS',
            'PER_FOUR_YEARS',
            'PER_SIX_MONTHS',
            'PER_THREE_YEARS',
            'PER_TWO_YEARS',
            'QUARTERLY',
            'WEEKLY',
          ])
          .meta({
            description:
              'An object specifying the frequency at which billing occurs for the price book item.',
            examples: [null],
          })
          .exactOptional(),
        billingPeriod: z
          .string()
          .meta({
            description:
              'An object specifying the period over which billing occurs for the price book item.',
            examples: [null],
          })
          .exactOptional(),
        customProperties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description:
              'A map of custom property names to their values, allowing for additional customization of the price book item.',
            examples: [null],
          }),
        pricing: PricingUpdateRequestSchema.exactOptional(),
        status: z
          .enum(['active', 'inactive'])
          .meta({
            description: 'An object indicating the current status of the price book item.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdValidate: t.procedure
    .input(
      z.object({
        priceBookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PriceBookValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
