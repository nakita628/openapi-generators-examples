import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePriceBookResponseForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooks: t.procedure
    .input(Schema.toStandardSchemaV1(PriceBookCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PriceBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          customProperties: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
            jsonSchemaExamples: [null],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An object representing the description of the price book to be updated.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An object representing the name of the price book to be updated.',
              jsonSchemaExamples: [null],
            }),
          ),
          supportedCurrencies: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings representing the currencies supported by the price book.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdDeactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePriceBookItemResponseForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          productId: Schema.String.annotate({
            description:
              'The unique identifier of the product to be added to the price book. It is a string and is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
            description:
              'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectIdWithErrorsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PriceBookAddProductRequestSchema).annotate({
            description:
              'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePriceBookItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(PriceBookItemBatchUpdateInputSchema).annotate({
            description:
              'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePriceBookItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          priceBookItemId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookItemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          priceBookItemId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          priceBookItemId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
          billingFrequency: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'An object specifying the frequency at which billing occurs for the price book item.',
              jsonSchemaExamples: [null],
            }),
          ),
          billingPeriod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An object specifying the period over which billing occurs for the price book item.',
              jsonSchemaExamples: [null],
            }),
          ),
          customProperties: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'A map of custom property names to their values, allowing for additional customization of the price book item.',
            jsonSchemaExamples: [null],
          }),
          pricing: Schema.optionalKey(PricingUpdateRequestSchema),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description: 'An object indicating the current status of the price book item.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          priceBookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PriceBookValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
