import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          archived: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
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
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PriceBookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        customProperties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An object representing the description of the price book to be updated.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An object representing the name of the price book to be updated.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        supportedCurrencies: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings representing the currencies supported by the price book.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdActivate: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdDeactivate: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePriceBookItemResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        productId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the product to be added to the price book. It is a string and is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchive: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        inputs: v.pipe(
          v.array(SimplePublicObjectIdSchema),
          v.description(
            'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectIdWithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreate: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        inputs: v.pipe(
          v.array(PriceBookAddProductRequestSchema),
          v.description(
            'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdate: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        inputs: v.pipe(
          v.array(PriceBookItemBatchUpdateInputSchema),
          v.description(
            'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        priceBookItemId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        priceBookItemId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        priceBookItemId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
        billingFrequency: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'An object specifying the frequency at which billing occurs for the price book item.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        billingPeriod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An object specifying the period over which billing occurs for the price book item.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        customProperties: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of custom property names to their values, allowing for additional customization of the price book item.',
          ),
          v.metadata({ examples: [null] }),
        ),
        pricing: v.optional(PricingUpdateRequestSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description('An object indicating the current status of the price book item.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdValidate: t.procedure
    .input(
      v.object({
        priceBookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PriceBookValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
