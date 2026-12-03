import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  SearchOptionsSchema,
  SearchPaginationSchema,
  SearchResultMetadataSchema,
  StoreAddCartShippingMethodsBaseSchema,
  StoreCartResponseSchema,
  StoreCartSchema,
  StoreClaimStoreCreditAccountResponseSchema,
  StoreCollectionResponseSchema,
  StoreCollectionSchema,
  StoreCreateCartSchema,
  StoreCreateReturnItemSchema,
  StoreCreateReturnShippingSchema,
  StoreCurrencyListResponseSchema,
  StoreCurrencyResponseSchema,
  StoreCustomerAddressListResponseSchema,
  StoreCustomerAddressResponseSchema,
  StoreCustomerResponseSchema,
  StoreCustomerSchema,
  StoreLocaleListResponseSchema,
  StoreOrderResponseSchema,
  StoreOrderSchema,
  StorePaymentCollectionResponseSchema,
  StorePaymentProviderSchema,
  StoreProductCategoryListResponseSchema,
  StoreProductCategoryResponseSchema,
  StoreProductListResponseSchema,
  StoreProductOptionResponseSchema,
  StoreProductOptionSchema,
  StoreProductResponseSchema,
  StoreProductTagListResponseSchema,
  StoreProductTagResponseSchema,
  StoreProductTypeListResponseSchema,
  StoreProductTypeResponseSchema,
  StoreProductVariantSchema,
  StoreRegionSchema,
  StoreReturnReasonResponseSchema,
  StoreReturnReasonSchema,
  StoreReturnResponseSchema,
  StoreShippingOptionListResponseSchema,
  StoreShippingOptionResponseSchema,
  StoreStoreCreditAccountResponseSchema,
  StoreStoreCreditAccountsResponseSchema,
  UpdateCartDataSchema,
} from '../components'

const t = initTRPC.create()

export const storeRouter = t.router({
  postStoreCarts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          body: (() => {
            const M0 = StoreCreateCartSchema
            const M1 = Schema.Struct({
              additional_data: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                }),
              ),
            }).annotate({ description: "The cart's details." })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })().annotate({ description: "The cart's details." }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCartsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          body: (() => {
            const M0 = UpdateCartDataSchema
            const M1 = Schema.Struct({
              additional_data: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                }),
              ),
            }).annotate({ description: 'The properties to update in the cart item.' })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })().annotate({ description: 'The properties to update in the cart item.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cart: StoreCartSchema }).annotate({
          description: "The updated cart's details.",
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('order'))).annotate({
              description:
                'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
            }),
            order: StoreOrderSchema,
          }).annotate({ description: "The created order's details." }),
          Schema.Struct({
            type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cart'))).annotate({
              description:
                'The type of the returned object. In this case, the cart is returned because an error has occurred.',
            }),
            cart: StoreCartSchema,
            error: Schema.Struct({
              message: Schema.String.annotate({ description: "The error's message." }),
              name: Schema.String.annotate({ description: "The error's name." }),
              type: Schema.String.annotate({
                description:
                  "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
              }),
            }).annotate({ description: "The error's details." }),
          }).annotate({ description: 'The details of why the cart completion failed.' }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          additional_data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          code: Schema.String.annotate({ description: "The gift card's code." }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdGiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          code: Schema.String.annotate({
            description: 'The gift card code to remove from the cart.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          body: Schema.Struct({
            ...Schema.Struct({
              variant_id: Schema.String.annotate({
                description: 'The ID of the product variant to add as a line item.',
              }),
              quantity: Schema.Number.annotate({ description: "The item's quantity." }),
              metadata: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: "The item's metadata, can hold custom key-value pairs.",
                }),
              ),
            }).annotate({ description: 'The details of the line item to add.' }).fields,
            ...Schema.Struct({
              additional_data: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                }),
              ),
            }).annotate({ description: 'The details of the line item to add.' }).fields,
          }).annotate({ description: 'The details of the line item to add.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItemsLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          line_id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          body: Schema.Struct({
            ...Schema.Struct({
              quantity: Schema.Number.annotate({ description: "The item's quantity." }),
              metadata: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: "The item's metadata, can hold custom key-value pairs.",
                }),
              ),
            }).annotate({ description: 'The details to update in the line item.' }).fields,
            ...Schema.Struct({
              additional_data: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                }),
              ),
            }).annotate({ description: 'The details to update in the line item.' }).fields,
          }).annotate({ description: 'The details to update in the line item.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdLineItemsLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          line_id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.String.annotate({ description: 'The ID of the deleted line item.' }),
            object: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('line-item')),
            ).annotate({ description: 'The name of the deleted object.' }),
            deleted: Schema.Boolean.annotate({ description: 'Whether the item was deleted.' }),
          }).annotate({ description: "The deletion's details." }).fields,
          ...Schema.Struct({
            parent: Schema.optionalKey(
              StoreCartSchema.annotate({ description: 'The cart that the item belonged to.' }),
            ),
          }).annotate({ description: "The deletion's details." }).fields,
        }).annotate({ description: "The deletion's details." }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          promo_codes: Schema.Array(
            Schema.String.annotate({ description: 'A promotion code.' }),
          ).annotate({ description: 'Promotion codes to add to the cart.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          promo_codes: Schema.Array(
            Schema.String.annotate({ description: 'A promotion code to remove from the cart.' }),
          ).annotate({ description: 'The promotion code to remove from the cart.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cart: StoreCartSchema }).annotate({ description: "The cart's details." }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdShippingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          body: Schema.Union([
            (() => {
              const M0 = StoreAddCartShippingMethodsBaseSchema
              const M1 = Schema.Struct({
                additional_data: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  }),
                ),
              }).annotate({ description: "The shipping method's details." })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            Schema.Array(StoreAddCartShippingMethodsBaseSchema)
              .annotate({ description: 'An array of shipping methods to add to the cart.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Struct({
                      additional_data: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                        }),
                      ),
                    }).annotate({ description: "The shipping method's details." }),
                  )(input),
                ),
              ),
          ]).annotate({ description: "The shipping method's details." }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdStoreCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          amount: Schema.Number.annotate({
            description: 'The amount of store credits to add to the cart.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdTaxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's title." }),
              Schema.Array(Schema.String.annotate({ description: 'A title.' })).annotate({
                description: 'Filter by collection titles.',
              }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the collection's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the collection's update date." }),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's handle." }),
              Schema.Array(Schema.String.annotate({ description: 'A handle.' })).annotate({
                description: 'Filter by collection handles.',
              }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the collection's searchable properties.",
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's ID." }),
              Schema.Array(
                Schema.String.annotate({ description: "The collection's ID." }),
              ).annotate({ description: 'Filter by collection IDs.' }),
            ]),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's external id." }),
              Schema.Array(
                Schema.String.annotate({ description: "A collection's external id." }),
              ).annotate({ description: 'Filter by collection external ids.' }),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items.' }),
          }).annotate({ description: 'The paginated list of collections.' }).fields,
          ...Schema.Struct({
            collections: Schema.Array(StoreCollectionSchema).annotate({
              description: "The collection's collections.",
            }),
          }).annotate({ description: 'The paginated list of collections.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the currency's searchable properties.",
            }),
          ),
          code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a currency code.' }),
              Schema.Array(Schema.String.annotate({ description: 'A currency code.' })).annotate({
                description: 'Filter by currency codes.',
              }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCurrencyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrenciesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCurrencyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: "The customer's email." }),
          ),
          company_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's company name." }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's first name." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's last name." }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's phone." }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "The customer's metadata, can hold custom key-value pairs.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/api/store#manage-metadata',
                description: 'Learn how to manage metadata',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          company_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's company name." }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's first name." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's last name." }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's phone." }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "The customer's metadata, can hold custom key-value pairs.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/api/store#manage-metadata',
                description: 'Learn how to manage metadata',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a city.' }),
              Schema.Array(Schema.String.annotate({ description: 'A city.' })).annotate({
                description: 'Filter by cities.',
              }),
            ]),
          ),
          postal_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a postal code.' }),
              Schema.Array(Schema.String.annotate({ description: 'A postal code.' })).annotate({
                description: 'Filter by postal codes.',
              }),
            ]),
          ),
          country_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a country code.' }),
              Schema.Array(Schema.String.annotate({ description: 'A country code.' })).annotate({
                description: 'Filter by country codes.',
              }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the address's searchable properties.",
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "The customer's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerAddressListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's first name." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's last name." }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's phone." }),
          ),
          company: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's company." }),
          ),
          address_1: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's first line." }),
          ),
          address_2: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's second line." }),
          ),
          city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
          country_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's country code." }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description: "The address's ISO 3166-2 province code. Must be lower-case.",
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's postal code." }),
          ),
          address_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's name." }),
          ),
          is_default_shipping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the address is used by default for shipping during checkout.',
            }),
          ),
          is_default_billing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the address is used by default for billing during checkout.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Holds custom key-value pairs.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's first name." }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's last name." }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: "The customer's phone." }),
          ),
          company: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's company." }),
          ),
          address_1: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's first line." }),
          ),
          address_2: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's second line." }),
          ),
          city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
          country_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's country code." }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description: "The address's ISO 3166-2 province code. Must be lower-case.",
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's postal code." }),
          ),
          address_name: Schema.optionalKey(
            Schema.String.annotate({ description: "The address's name." }),
          ),
          is_default_shipping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the address is used by default for shipping during checkout.',
            }),
          ),
          is_default_billing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the address is used by default for billing during checkout.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Holds custom key-value pairs.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.String.annotate({ description: "The address's ID." }),
            object: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('address')),
            ).annotate({ description: 'The name of the deleted object.' }),
            deleted: Schema.Boolean.annotate({ description: 'Whether the address was deleted.' }),
          }).annotate({ description: "The deletion's details." }).fields,
          ...Schema.Struct({
            parent: Schema.optionalKey(
              StoreCustomerSchema.annotate({
                description: 'The details of the customer the address belongs to.',
              }),
            ),
          }).annotate({ description: "The deletion's details." }).fields,
        }).annotate({ description: "The deletion's details." }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreGiftCardsIdOrCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrCode: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreLocales: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreLocaleListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by an order ID.' }),
              Schema.Array(Schema.String.annotate({ description: 'An order ID.' })).annotate({
                description: 'Filter by order IDs.',
              }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({ description: "The order's $and." }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({ description: "The order's $or." }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'canceled',
                'requires_action',
                'pending',
                'completed',
                'draft',
                'archived',
              ]).annotate({ description: "The order's status." }),
              Schema.Array(
                Schema.Literals([
                  'canceled',
                  'requires_action',
                  'pending',
                  'completed',
                  'draft',
                  'archived',
                ]).annotate({ description: "The status's details." }),
              ).annotate({ description: "The order's status." }),
            ]),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items.' }),
          }).annotate({ description: 'The paginated list of orders.' }).fields,
          ...Schema.Struct({
            orders: Schema.Array(StoreOrderSchema).annotate({ description: "The order's orders." }),
          }).annotate({ description: 'The paginated list of orders.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          token: Schema.String.annotate({
            description: "The order transfer's token issued when the transfer was requested.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          token: Schema.String.annotate({
            description: "The order transfer's token issued when the transfer was requested.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The transfer's description, which can be shown to the other customer receiving the request.",
            }),
          ),
          update_order_email: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart this payment collection is for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorePaymentCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          provider_id: Schema.String.annotate({
            description: 'The ID of the payment provider the customer chose.',
            jsonSchemaExamples: ['pp_stripe_stripe'],
          }),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Any data necessary for the payment provider to process the payment.',
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
                description: "Learn more about the payment session's data property",
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorePaymentCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          session_id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          client_data: Schema.Struct({}).annotate({
            description:
              "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorePaymentCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorePaymentProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          region_id: Schema.String.annotate({ description: 'Filter by a region ID.' }),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items.' }),
          }).annotate({ description: 'The list of payment providers.' }).fields,
          ...Schema.Struct({
            payment_providers: Schema.Array(StorePaymentProviderSchema).annotate({
              description: 'The list of payment providers.',
            }),
          }).annotate({ description: 'The list of payment providers.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the product category's properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product category's ID." }),
              Schema.Array(
                Schema.String.annotate({ description: 'A product category ID.' }),
              ).annotate({ description: 'Filter by product category IDs.' }),
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              }),
              Schema.Array(Schema.String.annotate({ description: 'A description.' })).annotate({
                description:
                  'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              }),
            ]),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a category's handle." }),
              Schema.Array(Schema.String.annotate({ description: 'A handle.' })).annotate({
                description: 'Filter by category handles.',
              }),
            ]),
          ),
          parent_category_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a category to retrieve its child categories.',
              }),
              Schema.Array(
                Schema.String.annotate({ description: "A product category's ID." }),
              ).annotate({
                description: 'The ID of categories to retrieve their child categories.',
              }),
            ]),
          ),
          include_ancestors_tree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
            }),
          ),
          include_descendants_tree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the category's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the category's update date." }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: "The product category's $or.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product category name.' }),
              Schema.Array(
                Schema.String.annotate({ description: 'A product category name.' }),
              ).annotate({ description: 'Filter by product category names.' }),
            ]),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Filter by a product category's external id.",
              }),
              Schema.Array(
                Schema.String.annotate({ description: "A product category's external id." }),
              ).annotate({ description: 'Filter by product category external ids.' }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductCategoryListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          include_ancestors_tree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
            }),
          ),
          include_descendants_tree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "A search term to filter the product option's searchable fields.",
            }),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by the product option's title." }),
              Schema.Array(
                Schema.String.annotate({ description: 'A product option title.' }),
              ).annotate({ description: 'Filter by multiple product option titles.' }),
            ]),
          ),
          is_exclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Filter by whether the product option is exclusive to a product or global.',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values in this array.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values not in this array.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by a product option's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values in this array.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values not in this array.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by a product option's update date." }),
          ),
          deleted_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values in this array.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values not in this array.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by a product option's deletion date." }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "The product option's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product option's ID." }),
              Schema.Array(
                Schema.String.annotate({ description: "The product option's ID." }),
              ).annotate({ description: 'Filter by product option IDs.' }),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before the returned items.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items.' }),
            estimate_count: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
              }),
            ),
          }).annotate({ description: 'This list of product options.' }).fields,
          ...Schema.Struct({
            product_options: Schema.Array(StoreProductOptionSchema).annotate({
              description: 'The list of product options.',
            }),
          }).annotate({ description: 'This list of product options.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductOptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Query to search product tag's searchable fields.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's ID." }),
              Schema.Array(Schema.String.annotate({ description: "A product tag's ID." })).annotate(
                { description: 'Filter by product tag IDs.' },
              ),
            ]),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's value." }),
              Schema.Array(
                Schema.String.annotate({ description: "A product tag's value." }),
              ).annotate({ description: 'Filter by product tag values.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the tag's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the tag's update date." }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's external ID." }),
              Schema.Array(
                Schema.String.annotate({ description: "A product tag's external ID." }),
              ).annotate({ description: 'Filter by product tag external IDs.' }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductTagListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductTagResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Query to search the product type's searchable fields.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's ID." }),
              Schema.Array(
                Schema.String.annotate({ description: "A product type's ID." }),
              ).annotate({ description: 'Filter by product type IDs.' }),
            ]),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's value." }),
              Schema.Array(
                Schema.String.annotate({ description: "A product type's value." }),
              ).annotate({ description: 'Filter by product type values.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the type's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the type's update date." }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's external ID." }),
              Schema.Array(
                Schema.String.annotate({ description: "A product type's external ID." }),
              ).annotate({ description: 'Filter by product type external IDs.' }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductTypeListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          sku: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product variant's sku." }),
              Schema.Array(
                Schema.String.annotate({ description: "The product variant's sku." }),
              ).annotate({ description: 'Filter by product variant skus.' }),
            ]),
          ),
          manage_inventory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter by whether Medusa manages inventory for the product variant.',
            }),
          ),
          allow_backorder: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Filter by whether backorders are allowed for the product variant.',
            }),
          ),
          product_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Filter by a product ID to retrieve its variants.',
              }),
              Schema.Array(Schema.String.annotate({ description: "The product's ID." })).annotate({
                description: 'Filter by product IDs to retrieve their variants.',
              }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Query to search variants by their searchable fields.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product variant's ID." }),
              Schema.Array(
                Schema.String.annotate({ description: "The product variant's ID." }),
              ).annotate({ description: 'Filter by product variant IDs.' }),
            ]),
          ),
          options: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ description: "The option's value." }),
              ),
              option_id: Schema.optionalKey(
                Schema.String.annotate({ description: "The option's ID." }),
              ),
            }).annotate({ description: "Apply filters on the product variant's options." }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Array(Schema.String).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter by values included in the given array.',
                }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter by values not included in the given array.',
                }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(Schema.String).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value exists or not.',
                }),
              ),
            }).annotate({ description: "Filter by the product variant's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Array(Schema.String).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter by values included in the given array.',
                }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter by values not included in the given array.',
                }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(Schema.String).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value exists or not.',
                }),
              ),
            }).annotate({ description: "Filter by the product variant's last update date." }),
          ),
          deleted_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Array(Schema.String).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter by values included in the given array.',
                }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter by values not included in the given array.',
                }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(Schema.String).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value exists or not.',
                }),
              ),
            }).annotate({ description: "Filter by the product variant's deletion date." }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: "The product variant's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({
              description: 'The maximum number of items returned in the list.',
            }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before the retrieved list.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items available.' }),
            estimate_count: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
              }),
            ),
          }).annotate({ description: 'The pagination details.' }).fields,
          ...Schema.Struct({
            variants: Schema.Array(StoreProductVariantSchema).annotate({
              description: 'The list of product variants.',
            }),
          }).annotate({ description: 'The list of product variants.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the product's searchable properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product ID.' }),
              Schema.Array(Schema.String.annotate({ description: 'A product ID.' })).annotate({
                description: 'Filter by product IDs.',
              }),
            ]),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a title.' }),
              Schema.Array(Schema.String.annotate({ description: 'A title.' })).annotate({
                description: 'Filter by titles.',
              }),
            ]),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product handle.' }),
              Schema.Array(Schema.String.annotate({ description: 'A product handle.' })).annotate({
                description: 'Filter by product handles.',
              }),
            ]),
          ),
          is_giftcard: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
          ),
          collection_id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "Filter by a collection's ID to retrieve the products in it.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
                description: "Storefront guide: Retrieve a collection's products.",
              },
            }),
          ),
          tag_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's ID." }),
              Schema.Array(Schema.String.annotate({ description: 'A product tag ID.' })).annotate({
                description: 'Filter by product tag IDs.',
              }),
            ]),
          ),
          type_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's ID." }),
              Schema.Array(Schema.String.annotate({ description: 'A product type ID.' })).annotate({
                description: 'Filter by product type IDs.',
              }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the product's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(Schema.String.annotate({ description: 'An exact match.' })).annotate(
                    { description: 'Filter by multiple exact matches.' },
                  ),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value to match.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The value not to match.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The value to match.' }),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to not match' }),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(
                          Schema.String.annotate({ description: 'The values to not match.' }),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The value to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to match.' }),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'The values to not match.' }),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'The values to match.' }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by the product's update date." }),
          ),
          region_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          sales_channel_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a sales channel to retrieve products in it.',
              }),
              Schema.Array(
                Schema.String.annotate({ description: "A sales channel's ID." }),
              ).annotate({
                description: 'The IDs of sales channels to retrieve products in them.',
              }),
            ]),
          ),
          category_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a product category to retrieve products in it.',
              }),
              Schema.Array(
                Schema.String.annotate({ description: "A product category's ID." }),
              ).annotate({
                description: 'The ID of product categories to retrieve products in them.',
              }),
            ]),
          ),
          variants: Schema.optionalKey(
            Schema.Struct({
              ...Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "The variant's SKU." }),
                    Schema.Array(
                      Schema.String.annotate({ description: 'A variant SKU.' }),
                    ).annotate({ description: "The variant's SKUs." }),
                  ]),
                ),
                manage_inventory: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: "Filter by whether Medusa manages the variant's inventory.",
                  }),
                ),
                allow_backorder: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Filter by whether backorders are allowed for the variant.',
                  }),
                ),
                product_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's product ID." }),
                    Schema.Array(
                      Schema.String.annotate({ description: "A variant's product ID." }),
                    ).annotate({ description: "Filter by the variant's product IDs." }),
                  ]),
                ),
                q: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Search term to filter the variant's searchable properties.",
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's ID." }),
                    Schema.Array(
                      Schema.String.annotate({ description: "A variant's ID." }),
                    ).annotate({ description: "Filter by the variant's IDs." }),
                  ]),
                ),
                options: Schema.optionalKey(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: "Filter by the option's value." }),
                    ),
                    option_id: Schema.optionalKey(
                      Schema.String.annotate({ description: "Filter by the option's option ID." }),
                    ),
                  }).annotate({ description: "Filter by the variant's options." }),
                ),
                created_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Array(Schema.String).annotate({
                          description: 'Filter by exact value.',
                        }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Filter by values included in the given array.',
                      }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Filter by whether a value exists or not.',
                      }),
                    ),
                  }).annotate({ description: "The variant's created at." }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Array(Schema.String).annotate({
                          description: 'Filter by exact value.',
                        }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Filter by values included in the given array.',
                      }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Filter by whether a value exists or not.',
                      }),
                    ),
                  }).annotate({ description: "The variant's updated at." }),
                ),
                deleted_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Array(Schema.String).annotate({
                          description: 'Filter by exact value.',
                        }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Filter by values included in the given array.',
                      }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Filter by whether a value exists or not.',
                      }),
                    ),
                  }).annotate({ description: "The variant's deleted at." }),
                ),
                limit: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Limit the number of items returned in the list.',
                    jsonSchemaExternalDocs: { url: '#pagination' },
                  }),
                ),
                offset: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The number of items to skip when retrieving a list.',
                    jsonSchemaExternalDocs: { url: '#pagination' },
                  }),
                ),
                order: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                    jsonSchemaExternalDocs: { url: '#pagination' },
                  }),
                ),
                with_deleted: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: "The variant's with deleted." }),
                ),
                fields: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                    jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
                  }),
                ),
                $and: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
              }).annotate({ description: "The product's variants." }).fields,
              ...Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's sku." }),
                    Schema.Array(
                      Schema.String.annotate({ description: "A variant's sku." }),
                    ).annotate({ description: "Filter by the variant's skus." }),
                  ]),
                ),
                ean: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's ean." }),
                    Schema.Array(
                      Schema.String.annotate({ description: "A variant's ean." }),
                    ).annotate({ description: "Filter by the variant's eans." }),
                  ]),
                ),
                upc: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's upc." }),
                    Schema.Array(
                      Schema.String.annotate({ description: "A variant's upc." }),
                    ).annotate({ description: "Filter by the variant's upcs." }),
                  ]),
                ),
                barcode: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's barcode." }),
                    Schema.Array(
                      Schema.String.annotate({ description: "A variant's barcode." }),
                    ).annotate({ description: "Filter by the variant's barcodes." }),
                  ]),
                ),
              }).annotate({ description: 'Filter the products by their variants.' }).fields,
            }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The product's country code." }),
          ),
          cart_id: Schema.optionalKey(
            Schema.String.annotate({ description: "The product's cart id." }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product's external ID." }),
              Schema.Array(Schema.String.annotate({ description: 'The external ID.' })).annotate({
                description: 'Filter by external IDs.',
              }),
            ]),
          ),
          option_value_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a product option value ID to retrieve products that have variants with that option value.',
              }),
              Schema.Array(
                Schema.String.annotate({ description: 'The product option value ID.' }),
              ).annotate({
                description:
                  'Filter by product option value IDs to retrieve products that have variants with those option values.',
              }),
            ]),
          ),
          option_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a product option ID to retrieve products that have variants with that option.',
              }),
              Schema.Array(
                Schema.String.annotate({ description: 'The product option ID.' }),
              ).annotate({
                description:
                  'Filter by product option IDs to retrieve products that have variants with those options.',
              }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          region_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          cart_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the region's searchable properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a region's ID." }),
              Schema.Array(Schema.String.annotate({ description: "A region's ID." })).annotate({
                description: 'Filter by region IDs.',
              }),
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a region name.' }),
              Schema.Array(Schema.String.annotate({ description: "A region's name." })).annotate({
                description: 'Filter by region names.',
              }),
            ]),
          ),
          currency_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Filter by a currency code to retrieve regions that use that code.',
              }),
              Schema.Array(Schema.String.annotate({ description: 'A currency code.' })).annotate({
                description:
                  'Filter by currency codes to retrieve regions that use one of these codes.',
              }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items.' }),
          }).annotate({ description: 'The paginated list of regions.' }).fields,
          ...Schema.Struct({
            regions: Schema.Array(StoreRegionSchema).annotate({
              description: 'The list of regions.',
            }),
          }).annotate({ description: 'The paginated list of regions.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ region: StoreRegionSchema }).annotate({
          description: "The region's details.",
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
            offset: Schema.Number.annotate({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
            count: Schema.Number.annotate({ description: 'The total number of items.' }),
          }).annotate({ description: 'The paginated list of return reasons.' }).fields,
          ...Schema.Struct({
            return_reasons: Schema.Array(StoreReturnReasonSchema).annotate({
              description: 'The list of return reasons.',
            }),
          }).annotate({ description: 'The paginated list of return reasons.' }).fields,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasonsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreReturnReasonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreReturns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          order_id: Schema.String.annotate({
            description: 'The ID of the order this return is created for.',
          }),
          items: Schema.Array(StoreCreateReturnItemSchema).annotate({
            description: "The return's items.",
          }),
          return_shipping: StoreCreateReturnShippingSchema,
          note: Schema.optionalKey(
            Schema.String.annotate({ description: 'A note with more details about the return.' }),
          ),
          receive_now: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to mark the return as received.' }),
          ),
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the location that items are returned to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreReturnResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          body: Schema.Union([
            Schema.Struct({
              queries: Schema.Array(
                Schema.Struct({
                  ...Schema.Struct({
                    entity: Schema.String.annotate({
                      description:
                        'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                    }),
                    fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: "A field's dotted path." }),
                      ).annotate({
                        description:
                          'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                      }),
                    ),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        ...Schema.Struct({
                          $and: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $or: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $not: Schema.optionalKey(
                            Schema.Struct({
                              ...Schema.Struct({
                                $and: Schema.optionalKey(
                                  Schema.Array(Schema.Struct({})).annotate({
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $or: Schema.optionalKey(
                                  Schema.Array(Schema.Struct({})).annotate({
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $not: Schema.optionalKey(
                                  Schema.Struct({
                                    ...Schema.Struct({
                                      $and: Schema.optionalKey(
                                        Schema.Array(Schema.Struct({})).annotate({
                                          description:
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $or: Schema.optionalKey(
                                        Schema.Array(Schema.Struct({})).annotate({
                                          description:
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $not: Schema.optionalKey(
                                        Schema.Struct({
                                          ...Schema.Struct({
                                            $and: Schema.optionalKey(
                                              Schema.Array(Schema.Struct({})).annotate({
                                                description:
                                                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                              }),
                                            ),
                                            $or: Schema.optionalKey(
                                              Schema.Array(Schema.Struct({})).annotate({
                                                description:
                                                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                              }),
                                            ),
                                            $not: Schema.optionalKey(
                                              Schema.Struct({
                                                ...Schema.Struct({}).annotate({
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                }).fields,
                                                ...Schema.Struct({}).annotate({
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                }).fields,
                                              }),
                                            ),
                                            q: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'The free-text query to match the documents against.',
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'Filter by values not matching the conditions in this parameter.',
                                          }).fields,
                                          ...Schema.Struct({}).annotate({
                                            description:
                                              'Filter by values not matching the conditions in this parameter.',
                                          }).fields,
                                        }),
                                      ),
                                      q: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The free-text query to match the documents against.',
                                        }),
                                      ),
                                    }).annotate({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }).fields,
                                    ...Schema.Struct({}).annotate({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }).fields,
                                  }),
                                ),
                                q: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The free-text query to match the documents against.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }).fields,
                              ...Schema.Struct({}).annotate({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }).fields,
                            }),
                          ),
                          q: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The free-text query to match the documents against.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The filters to apply, including the free-text query as `q`.',
                        }).fields,
                        ...Schema.Struct({}).annotate({
                          description:
                            'The filters to apply, including the free-text query as `q`.',
                        }).fields,
                      }),
                    ),
                    pagination: Schema.optionalKey(SearchPaginationSchema),
                  }).annotate({
                    description: "A single query to run against one of the store's search indexes.",
                  }).fields,
                  ...Schema.Struct({
                    search_options: Schema.optionalKey(SearchOptionsSchema),
                  }).annotate({
                    description:
                      'The options changing how the query is matched, scored, and aggregated.',
                  }).fields,
                }),
              ).annotate({
                description: 'The queries to run, in the order their results are returned in.',
              }),
            }).annotate({
              description: 'A batch of queries to run in one round-trip to the search engine.',
            }),
            Schema.Struct({
              ...Schema.Struct({
                entity: Schema.String.annotate({
                  description:
                    'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                }),
                fields: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ description: "A field's dotted path." }),
                  ).annotate({
                    description:
                      'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                  }),
                ),
                filters: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      $and: Schema.optionalKey(
                        Schema.Array(Schema.Struct({})).annotate({
                          description:
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        }),
                      ),
                      $or: Schema.optionalKey(
                        Schema.Array(Schema.Struct({})).annotate({
                          description:
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        }),
                      ),
                      $not: Schema.optionalKey(
                        Schema.Struct({
                          ...Schema.Struct({
                            $and: Schema.optionalKey(
                              Schema.Array(Schema.Struct({})).annotate({
                                description:
                                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                              }),
                            ),
                            $or: Schema.optionalKey(
                              Schema.Array(Schema.Struct({})).annotate({
                                description:
                                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                              }),
                            ),
                            $not: Schema.optionalKey(
                              Schema.Struct({
                                ...Schema.Struct({
                                  $and: Schema.optionalKey(
                                    Schema.Array(Schema.Struct({})).annotate({
                                      description:
                                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                    }),
                                  ),
                                  $or: Schema.optionalKey(
                                    Schema.Array(Schema.Struct({})).annotate({
                                      description:
                                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                    }),
                                  ),
                                  $not: Schema.optionalKey(
                                    Schema.Struct({
                                      ...Schema.Struct({
                                        $and: Schema.optionalKey(
                                          Schema.Array(Schema.Struct({})).annotate({
                                            description:
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          }),
                                        ),
                                        $or: Schema.optionalKey(
                                          Schema.Array(Schema.Struct({})).annotate({
                                            description:
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          }),
                                        ),
                                        $not: Schema.optionalKey(
                                          Schema.Struct({
                                            ...Schema.Struct({
                                              $and: Schema.optionalKey(
                                                Schema.Array(Schema.Struct({})).annotate({
                                                  description:
                                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                }),
                                              ),
                                              $or: Schema.optionalKey(
                                                Schema.Array(Schema.Struct({})).annotate({
                                                  description:
                                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                }),
                                              ),
                                              $not: Schema.optionalKey(
                                                Schema.Struct({
                                                  ...Schema.Struct({}).annotate({
                                                    description:
                                                      'Filter by values not matching the conditions in this parameter.',
                                                  }).fields,
                                                  ...Schema.Struct({}).annotate({
                                                    description:
                                                      'Filter by values not matching the conditions in this parameter.',
                                                  }).fields,
                                                }),
                                              ),
                                              q: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description:
                                                    'The free-text query to match the documents against.',
                                                }),
                                              ),
                                            }).annotate({
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            }).fields,
                                            ...Schema.Struct({}).annotate({
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            }).fields,
                                          }),
                                        ),
                                        q: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'The free-text query to match the documents against.',
                                          }),
                                        ),
                                      }).annotate({
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      }).fields,
                                      ...Schema.Struct({}).annotate({
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      }).fields,
                                    }),
                                  ),
                                  q: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The free-text query to match the documents against.',
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'Filter by values not matching the conditions in this parameter.',
                                }).fields,
                                ...Schema.Struct({}).annotate({
                                  description:
                                    'Filter by values not matching the conditions in this parameter.',
                                }).fields,
                              }),
                            ),
                            q: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The free-text query to match the documents against.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }).fields,
                          ...Schema.Struct({}).annotate({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }).fields,
                        }),
                      ),
                      q: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The free-text query to match the documents against.',
                        }),
                      ),
                    }).annotate({
                      description: 'The filters to apply, including the free-text query as `q`.',
                    }).fields,
                    ...Schema.Struct({}).annotate({
                      description: 'The filters to apply, including the free-text query as `q`.',
                    }).fields,
                  }),
                ),
                pagination: Schema.optionalKey(SearchPaginationSchema),
              }).annotate({
                description: "A single query to run against one of the store's search indexes.",
              }).fields,
              ...Schema.Struct({
                search_options: Schema.optionalKey(SearchOptionsSchema),
              }).annotate({
                description:
                  'The options changing how the query is matched, scored, and aggregated.',
              }).fields,
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              hits: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description:
                      "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                  }),
                  score: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        "The hit's relevance score. It's only returned when the query enables `include_score`.",
                    }),
                  ),
                  document: Schema.Struct({}).annotate({
                    description:
                      'The retrievable fields the search engine returned for this document.',
                  }),
                  highlights: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                    }),
                  ),
                }).annotate({ description: 'A document matching the query.' }),
              ).annotate({
                description:
                  "The documents matching the query, ordered by the query's sort or by relevance.",
              }),
              facets: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The computed facets, keyed by the field they were requested on.',
                }),
              ),
              metadata: SearchResultMetadataSchema,
              provider_metadata: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'Extra details the search provider returned, passed through as-is.',
                }),
              ),
            }).annotate({ description: 'The results of one of the posted queries.' }),
          ).annotate({
            description: 'The results of the posted queries, in the order they were sent in.',
          }),
        }).annotate({ description: 'The results of the search queries.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreShippingOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart to retrieve its shipping options.',
          }),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          is_return: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the shipping option can be used for returns.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreShippingOptionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreShippingOptionsIdCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart the shipping option is used in.',
          }),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "Custom data that's useful for the fulfillment provider to calculate the price.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreShippingOptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_code: Schema.optionalKey(
            Schema.String.annotate({
              description: "Filter by the store credit account's currency code.",
              jsonSchemaExamples: ['usd'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values in this array.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values not in this array.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by a store credit account's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Array(
                    Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values in this array.' }),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: 'Filter by values not in this array.' }),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Array(
                    Schema.String.annotate({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Filter by whether a value for this parameter exists (not `null`).',
                }),
              ),
            }).annotate({ description: "Filter by a store credit account's update date." }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Limit the number of items returned in the list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of items to skip when retrieving a list.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to include deleted records in the result.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreStoreCreditAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreStoreCreditAccountsClaim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          code: Schema.String.annotate({ description: "The store credit account's code." }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreClaimStoreCreditAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreStoreCreditAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
