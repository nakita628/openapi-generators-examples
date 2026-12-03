import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        body: v.pipe(
          v.intersect([
            StoreCreateCartSchema,
            v.pipe(
              v.partial(
                v.object({
                  additional_data: v.pipe(
                    v.object({}),
                    v.description(
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    ),
                  ),
                }),
              ),
              v.description("The cart's details."),
            ),
          ]),
          v.description("The cart's details."),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCartsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        body: v.pipe(
          v.intersect([
            UpdateCartDataSchema,
            v.pipe(
              v.partial(
                v.object({
                  additional_data: v.pipe(
                    v.object({}),
                    v.description(
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    ),
                  ),
                }),
              ),
              v.description('The properties to update in the cart item.'),
            ),
          ]),
          v.description('The properties to update in the cart item.'),
        ),
      }),
    )
    .output(
      v.pipe(v.object({ cart: StoreCartSchema }), v.description("The updated cart's details.")),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdComplete: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.object({
            type: v.pipe(
              v.optional(v.string(), 'order'),
              v.description(
                'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
              ),
            ),
            order: StoreOrderSchema,
          }),
          v.description("The created order's details."),
        ),
        v.pipe(
          v.object({
            type: v.pipe(
              v.optional(v.string(), 'cart'),
              v.description(
                'The type of the returned object. In this case, the cart is returned because an error has occurred.',
              ),
            ),
            cart: StoreCartSchema,
            error: v.pipe(
              v.object({
                message: v.pipe(v.string(), v.description("The error's message.")),
                name: v.pipe(v.string(), v.description("The error's name.")),
                type: v.pipe(
                  v.string(),
                  v.description(
                    "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
                  ),
                ),
              }),
              v.description("The error's details."),
            ),
          }),
          v.description('The details of why the cart completion failed.'),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdCustomer: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        additional_data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            ),
          ),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdGiftCards: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        code: v.pipe(v.string(), v.description("The gift card's code.")),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdGiftCards: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        code: v.pipe(v.string(), v.description('The gift card code to remove from the cart.')),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        body: v.pipe(
          v.intersect([
            v.pipe(
              v.object({
                variant_id: v.pipe(
                  v.string(),
                  v.description('The ID of the product variant to add as a line item.'),
                ),
                quantity: v.pipe(v.number(), v.description("The item's quantity.")),
                metadata: v.optional(
                  v.pipe(
                    v.object({}),
                    v.description("The item's metadata, can hold custom key-value pairs."),
                  ),
                ),
              }),
              v.description('The details of the line item to add.'),
            ),
            v.pipe(
              v.partial(
                v.object({
                  additional_data: v.pipe(
                    v.object({}),
                    v.description(
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    ),
                  ),
                }),
              ),
              v.description('The details of the line item to add.'),
            ),
          ]),
          v.description('The details of the line item to add.'),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItemsLineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        line_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        body: v.pipe(
          v.intersect([
            v.pipe(
              v.object({
                quantity: v.pipe(v.number(), v.description("The item's quantity.")),
                metadata: v.optional(
                  v.pipe(
                    v.object({}),
                    v.description("The item's metadata, can hold custom key-value pairs."),
                  ),
                ),
              }),
              v.description('The details to update in the line item.'),
            ),
            v.pipe(
              v.partial(
                v.object({
                  additional_data: v.pipe(
                    v.object({}),
                    v.description(
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    ),
                  ),
                }),
              ),
              v.description('The details to update in the line item.'),
            ),
          ]),
          v.description('The details to update in the line item.'),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdLineItemsLineId: t.procedure
    .input(
      v.object({
        id: v.string(),
        line_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the deleted line item.')),
              object: v.pipe(
                v.optional(v.string(), 'line-item'),
                v.description('The name of the deleted object.'),
              ),
              deleted: v.pipe(v.boolean(), v.description('Whether the item was deleted.')),
            }),
            v.description("The deletion's details."),
          ),
          v.pipe(
            v.partial(
              v.object({
                parent: v.pipe(
                  StoreCartSchema,
                  v.description('The cart that the item belonged to.'),
                ),
              }),
            ),
            v.description("The deletion's details."),
          ),
        ]),
        v.description("The deletion's details."),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdPromotions: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        promo_codes: v.pipe(
          v.array(v.pipe(v.string(), v.description('A promotion code.'))),
          v.description('Promotion codes to add to the cart.'),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdPromotions: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        promo_codes: v.pipe(
          v.array(v.pipe(v.string(), v.description('A promotion code to remove from the cart.'))),
          v.description('The promotion code to remove from the cart.'),
        ),
      }),
    )
    .output(v.pipe(v.object({ cart: StoreCartSchema }), v.description("The cart's details.")))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdShippingMethods: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        body: v.pipe(
          v.union([
            v.intersect([
              StoreAddCartShippingMethodsBaseSchema,
              v.pipe(
                v.partial(
                  v.object({
                    additional_data: v.pipe(
                      v.object({}),
                      v.description(
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                      ),
                    ),
                  }),
                ),
                v.description("The shipping method's details."),
              ),
            ]),
            v.intersect([
              v.pipe(
                v.array(StoreAddCartShippingMethodsBaseSchema),
                v.description('An array of shipping methods to add to the cart.'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    additional_data: v.pipe(
                      v.object({}),
                      v.description(
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                      ),
                    ),
                  }),
                ),
                v.description("The shipping method's details."),
              ),
            ]),
          ]),
          v.description("The shipping method's details."),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdStoreCredits: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        amount: v.pipe(
          v.number(),
          v.description('The amount of store credits to add to the cart.'),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdTaxes: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollections: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          title: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's title.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A title.'))),
              v.description('Filter by collection titles.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the collection's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the collection's update date."),
          ),
          handle: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's handle.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A handle.'))),
              v.description('Filter by collection handles.'),
            ),
          ]),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the collection's searchable properties."),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("The collection's ID."))),
              v.description('Filter by collection IDs.'),
            ),
          ]),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's external id.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A collection's external id."))),
              v.description('Filter by collection external ids.'),
            ),
          ]),
        }),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before retrieving the returned items.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items.')),
          }),
          v.description('The paginated list of collections.'),
        ),
        v.pipe(
          v.object({
            collections: v.pipe(
              v.array(StoreCollectionSchema),
              v.description("The collection's collections."),
            ),
          }),
          v.description('The paginated list of collections.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrencies: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the currency's searchable properties."),
          ),
          code: v.union([
            v.pipe(v.string(), v.description('Filter by a currency code.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A currency code.'))),
              v.description('Filter by currency codes.'),
            ),
          ]),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(StoreCurrencyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrenciesCode: t.procedure
    .input(
      v.object({
        code: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreCurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomers: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          email: v.pipe(v.pipe(v.string(), v.email()), v.description("The customer's email.")),
          company_name: v.pipe(v.string(), v.description("The customer's company name.")),
          first_name: v.pipe(v.string(), v.description("The customer's first name.")),
          last_name: v.pipe(v.string(), v.description("The customer's last name.")),
          phone: v.pipe(v.string(), v.description("The customer's phone.")),
          metadata: v.pipe(
            v.object({}),
            v.description("The customer's metadata, can hold custom key-value pairs."),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/api/store#manage-metadata',
                description: 'Learn how to manage metadata',
              },
            }),
          ),
        }),
      ),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMe: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(StoreCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMe: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          company_name: v.pipe(v.string(), v.description("The customer's company name.")),
          first_name: v.pipe(v.string(), v.description("The customer's first name.")),
          last_name: v.pipe(v.string(), v.description("The customer's last name.")),
          phone: v.pipe(v.string(), v.description("The customer's phone.")),
          metadata: v.pipe(
            v.object({}),
            v.description("The customer's metadata, can hold custom key-value pairs."),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/api/store#manage-metadata',
                description: 'Learn how to manage metadata',
              },
            }),
          ),
        }),
      ),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddresses: t.procedure
    .input(
      v.partial(
        v.object({
          city: v.union([
            v.pipe(v.string(), v.description('Filter by a city.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A city.'))),
              v.description('Filter by cities.'),
            ),
          ]),
          postal_code: v.union([
            v.pipe(v.string(), v.description('Filter by a postal code.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A postal code.'))),
              v.description('Filter by postal codes.'),
            ),
          ]),
          country_code: v.union([
            v.pipe(v.string(), v.description('Filter by a country code.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A country code.'))),
              v.description('Filter by country codes.'),
            ),
          ]),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the address's searchable properties."),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          with_deleted: v.pipe(v.boolean(), v.description("The customer's with deleted.")),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    )
    .output(StoreCustomerAddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddresses: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          first_name: v.pipe(v.string(), v.description("The customer's first name.")),
          last_name: v.pipe(v.string(), v.description("The customer's last name.")),
          phone: v.pipe(v.string(), v.description("The customer's phone.")),
          company: v.pipe(v.string(), v.description("The address's company.")),
          address_1: v.pipe(v.string(), v.description("The address's first line.")),
          address_2: v.pipe(v.string(), v.description("The address's second line.")),
          city: v.pipe(v.string(), v.description("The address's city.")),
          country_code: v.pipe(v.string(), v.description("The address's country code.")),
          province: v.pipe(
            v.string(),
            v.description("The address's ISO 3166-2 province code. Must be lower-case."),
            v.metadata({
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          postal_code: v.pipe(v.string(), v.description("The address's postal code.")),
          address_name: v.pipe(v.string(), v.description("The address's name.")),
          is_default_shipping: v.pipe(
            v.boolean(),
            v.description('Whether the address is used by default for shipping during checkout.'),
          ),
          is_default_billing: v.pipe(
            v.boolean(),
            v.description('Whether the address is used by default for billing during checkout.'),
          ),
          metadata: v.pipe(v.object({}), v.description('Holds custom key-value pairs.')),
        }),
      ),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      v.object({
        address_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreCustomerAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      v.object({
        address_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        first_name: v.optional(v.pipe(v.string(), v.description("The customer's first name."))),
        last_name: v.optional(v.pipe(v.string(), v.description("The customer's last name."))),
        phone: v.optional(v.pipe(v.string(), v.description("The customer's phone."))),
        company: v.optional(v.pipe(v.string(), v.description("The address's company."))),
        address_1: v.optional(v.pipe(v.string(), v.description("The address's first line."))),
        address_2: v.optional(v.pipe(v.string(), v.description("The address's second line."))),
        city: v.optional(v.pipe(v.string(), v.description("The address's city."))),
        country_code: v.optional(v.pipe(v.string(), v.description("The address's country code."))),
        province: v.optional(
          v.pipe(
            v.string(),
            v.description("The address's ISO 3166-2 province code. Must be lower-case."),
            v.metadata({
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
        ),
        postal_code: v.optional(v.pipe(v.string(), v.description("The address's postal code."))),
        address_name: v.optional(v.pipe(v.string(), v.description("The address's name."))),
        is_default_shipping: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the address is used by default for shipping during checkout.'),
          ),
        ),
        is_default_billing: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the address is used by default for billing during checkout.'),
          ),
        ),
        metadata: v.optional(v.pipe(v.object({}), v.description('Holds custom key-value pairs.'))),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      v.object({
        address_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description("The address's ID.")),
              object: v.pipe(
                v.optional(v.string(), 'address'),
                v.description('The name of the deleted object.'),
              ),
              deleted: v.pipe(v.boolean(), v.description('Whether the address was deleted.')),
            }),
            v.description("The deletion's details."),
          ),
          v.pipe(
            v.partial(
              v.object({
                parent: v.pipe(
                  StoreCustomerSchema,
                  v.description('The details of the customer the address belongs to.'),
                ),
              }),
            ),
            v.description("The deletion's details."),
          ),
        ]),
        v.description("The deletion's details."),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreGiftCardsIdOrCode: t.procedure
    .input(
      v.object({
        idOrCode: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreLocales: t.procedure
    .input(
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(StoreLocaleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrders: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          id: v.union([
            v.pipe(v.string(), v.description('Filter by an order ID.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('An order ID.'))),
              v.description('Filter by order IDs.'),
            ),
          ]),
          $and: v.pipe(v.array(v.object({})), v.description("The order's $and.")),
          $or: v.pipe(v.array(v.object({})), v.description("The order's $or.")),
          status: v.union([
            v.pipe(
              v.picklist([
                'canceled',
                'requires_action',
                'pending',
                'completed',
                'draft',
                'archived',
              ]),
              v.description("The order's status."),
            ),
            v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
                    'canceled',
                    'requires_action',
                    'pending',
                    'completed',
                    'draft',
                    'archived',
                  ]),
                  v.description("The status's details."),
                ),
              ),
              v.description("The order's status."),
            ),
          ]),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before retrieving the returned items.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items.')),
          }),
          v.description('The paginated list of orders.'),
        ),
        v.pipe(
          v.object({
            orders: v.pipe(v.array(StoreOrderSchema), v.description("The order's orders.")),
          }),
          v.description('The paginated list of orders.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrdersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferAccept: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description("The order transfer's token issued when the transfer was requested."),
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferCancel: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferDecline: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        token: v.pipe(
          v.string(),
          v.description("The order transfer's token issued when the transfer was requested."),
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferRequest: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The transfer's description, which can be shown to the other customer receiving the request.",
            ),
          ),
        ),
        update_order_email: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
          ),
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollections: t.procedure
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        cart_id: v.pipe(
          v.string(),
          v.description('The ID of the cart this payment collection is for.'),
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessions: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        provider_id: v.pipe(
          v.string(),
          v.description('The ID of the payment provider the customer chose.'),
          v.metadata({ examples: ['pp_stripe_stripe'] }),
        ),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description('Any data necessary for the payment provider to process the payment.'),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
                description: "Learn more about the payment session's data property",
              },
            }),
          ),
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessionsSessionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        session_id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        client_data: v.pipe(
          v.object({}),
          v.description(
            "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
          ),
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorePaymentProviders: t.procedure
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
        ),
        region_id: v.pipe(v.string(), v.description('Filter by a region ID.')),
        with_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether to include deleted records in the result.')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before retrieving the returned items.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items.')),
          }),
          v.description('The list of payment providers.'),
        ),
        v.pipe(
          v.object({
            payment_providers: v.pipe(
              v.array(StorePaymentProviderSchema),
              v.description('The list of payment providers.'),
            ),
          }),
          v.description('The list of payment providers.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategories: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the product category's properties."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product category's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product category ID.'))),
              v.description('Filter by product category IDs.'),
            ),
          ]),
          description: v.union([
            v.pipe(
              v.string(),
              v.description(
                'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              ),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A description.'))),
              v.description(
                'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              ),
            ),
          ]),
          handle: v.union([
            v.pipe(v.string(), v.description("Filter by a category's handle.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A handle.'))),
              v.description('Filter by category handles.'),
            ),
          ]),
          parent_category_id: v.union([
            v.pipe(
              v.string(),
              v.description('The ID of a category to retrieve its child categories.'),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product category's ID."))),
              v.description('The ID of categories to retrieve their child categories.'),
            ),
          ]),
          include_ancestors_tree: v.pipe(
            v.boolean(),
            v.description(
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
            ),
          ),
          include_descendants_tree: v.pipe(
            v.boolean(),
            v.description(
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
            ),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the category's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the category's update date."),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(v.array(v.object({})), v.description("The product category's $or.")),
          name: v.union([
            v.pipe(v.string(), v.description('Filter by a product category name.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product category name.'))),
              v.description('Filter by product category names.'),
            ),
          ]),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product category's external id.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product category's external id."))),
              v.description('Filter by product category external ids.'),
            ),
          ]),
        }),
      ),
    )
    .output(StoreProductCategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategoriesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        include_ancestors_tree: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
            ),
          ),
        ),
        include_descendants_tree: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreProductCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptions: t.procedure
    .input(
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          q: v.pipe(
            v.string(),
            v.description("A search term to filter the product option's searchable fields."),
          ),
          title: v.union([
            v.pipe(v.string(), v.description("Filter by the product option's title.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product option title.'))),
              v.description('Filter by multiple product option titles.'),
            ),
          ]),
          is_exclusive: v.pipe(
            v.boolean(),
            v.description(
              'Filter by whether the product option is exclusive to a product or global.',
            ),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a product option's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a product option's update date."),
          ),
          deleted_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a product option's deletion date."),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          with_deleted: v.pipe(v.boolean(), v.description("The product option's with deleted.")),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product option's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("The product option's ID."))),
              v.description('Filter by product option IDs.'),
            ),
          ]),
        }),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before the returned items.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items.')),
            estimate_count: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                ),
              ),
            ),
          }),
          v.description('This list of product options.'),
        ),
        v.pipe(
          v.object({
            product_options: v.pipe(
              v.array(StoreProductOptionSchema),
              v.description('The list of product options.'),
            ),
          }),
          v.description('This list of product options.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
      }),
    )
    .output(StoreProductOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTags: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          q: v.pipe(v.string(), v.description("Query to search product tag's searchable fields.")),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product tag's ID."))),
              v.description('Filter by product tag IDs.'),
            ),
          ]),
          value: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's value.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product tag's value."))),
              v.description('Filter by product tag values.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the tag's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the tag's update date."),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's external ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product tag's external ID."))),
              v.description('Filter by product tag external IDs.'),
            ),
          ]),
        }),
      ),
    )
    .output(StoreProductTagListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTagsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreProductTagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypes: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Query to search the product type's searchable fields."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product type's ID."))),
              v.description('Filter by product type IDs.'),
            ),
          ]),
          value: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's value.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product type's value."))),
              v.description('Filter by product type values.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the type's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the type's update date."),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's external ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product type's external ID."))),
              v.description('Filter by product type external IDs.'),
            ),
          ]),
        }),
      ),
    )
    .output(StoreProductTypeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreProductTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductVariants: t.procedure
    .input(
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          sku: v.union([
            v.pipe(v.string(), v.description("Filter by a product variant's sku.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("The product variant's sku."))),
              v.description('Filter by product variant skus.'),
            ),
          ]),
          manage_inventory: v.pipe(
            v.boolean(),
            v.description('Filter by whether Medusa manages inventory for the product variant.'),
          ),
          allow_backorder: v.pipe(
            v.boolean(),
            v.description('Filter by whether backorders are allowed for the product variant.'),
          ),
          product_id: v.union([
            v.pipe(v.string(), v.description('Filter by a product ID to retrieve its variants.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("The product's ID."))),
              v.description('Filter by product IDs to retrieve their variants.'),
            ),
          ]),
          q: v.pipe(
            v.string(),
            v.description('Query to search variants by their searchable fields.'),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product variant's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("The product variant's ID."))),
              v.description('Filter by product variant IDs.'),
            ),
          ]),
          options: v.pipe(
            v.partial(
              v.object({
                value: v.pipe(v.string(), v.description("The option's value.")),
                option_id: v.pipe(v.string(), v.description("The option's ID.")),
              }),
            ),
            v.description("Apply filters on the product variant's options."),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by exact value.')),
                  v.pipe(v.array(v.string()), v.description('Filter by exact value.')),
                ]),
                $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                $in: v.pipe(
                  v.array(v.string()),
                  v.description('Filter by values included in the given array.'),
                ),
                $nin: v.pipe(
                  v.array(v.string()),
                  v.description('Filter by values not included in the given array.'),
                ),
                $not: v.union([
                  v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than the given value.'),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than or equal to the given value.'),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description('Filter by values less than the given value.'),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description('Filter by values less than or equal to the given value.'),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find overlapping values.'),
                ),
                $contains: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $contained: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description('Filter by whether a value exists or not.'),
                ),
              }),
            ),
            v.description("Filter by the product variant's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by exact value.')),
                  v.pipe(v.array(v.string()), v.description('Filter by exact value.')),
                ]),
                $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                $in: v.pipe(
                  v.array(v.string()),
                  v.description('Filter by values included in the given array.'),
                ),
                $nin: v.pipe(
                  v.array(v.string()),
                  v.description('Filter by values not included in the given array.'),
                ),
                $not: v.union([
                  v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than the given value.'),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than or equal to the given value.'),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description('Filter by values less than the given value.'),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description('Filter by values less than or equal to the given value.'),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find overlapping values.'),
                ),
                $contains: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $contained: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description('Filter by whether a value exists or not.'),
                ),
              }),
            ),
            v.description("Filter by the product variant's last update date."),
          ),
          deleted_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by exact value.')),
                  v.pipe(v.array(v.string()), v.description('Filter by exact value.')),
                ]),
                $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                $in: v.pipe(
                  v.array(v.string()),
                  v.description('Filter by values included in the given array.'),
                ),
                $nin: v.pipe(
                  v.array(v.string()),
                  v.description('Filter by values not included in the given array.'),
                ),
                $not: v.union([
                  v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than the given value.'),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than or equal to the given value.'),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description('Filter by values less than the given value.'),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description('Filter by values less than or equal to the given value.'),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find overlapping values.'),
                ),
                $contains: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $contained: v.pipe(
                  v.array(v.string()),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description('Filter by whether a value exists or not.'),
                ),
              }),
            ),
            v.description("Filter by the product variant's deletion date."),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          with_deleted: v.pipe(v.boolean(), v.description("The product variant's with deleted.")),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(
              v.number(),
              v.description('The maximum number of items returned in the list.'),
            ),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before the retrieved list.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items available.')),
            estimate_count: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                ),
              ),
            ),
          }),
          v.description('The pagination details.'),
        ),
        v.pipe(
          v.object({
            variants: v.pipe(
              v.array(StoreProductVariantSchema),
              v.description('The list of product variants.'),
            ),
          }),
          v.description('The list of product variants.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProducts: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the product's searchable properties."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description('Filter by a product ID.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product ID.'))),
              v.description('Filter by product IDs.'),
            ),
          ]),
          title: v.union([
            v.pipe(v.string(), v.description('Filter by a title.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A title.'))),
              v.description('Filter by titles.'),
            ),
          ]),
          handle: v.union([
            v.pipe(v.string(), v.description('Filter by a product handle.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product handle.'))),
              v.description('Filter by product handles.'),
            ),
          ]),
          is_giftcard: v.pipe(v.boolean(), v.description('Whether the product is a gift card.')),
          collection_id: v.pipe(
            v.any(),
            v.description("Filter by a collection's ID to retrieve the products in it."),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
                description: "Storefront guide: Retrieve a collection's products.",
              },
            }),
          ),
          tag_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product tag ID.'))),
              v.description('Filter by product tag IDs.'),
            ),
          ]),
          type_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A product type ID.'))),
              v.description('Filter by product type IDs.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the product's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the product's update date."),
          ),
          region_id: v.pipe(
            v.string(),
            v.description(
              "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
            ),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          province: v.pipe(
            v.string(),
            v.description(
              'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
            ),
            v.metadata({
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          sales_channel_id: v.union([
            v.pipe(
              v.string(),
              v.description('The ID of a sales channel to retrieve products in it.'),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A sales channel's ID."))),
              v.description('The IDs of sales channels to retrieve products in them.'),
            ),
          ]),
          category_id: v.union([
            v.pipe(
              v.string(),
              v.description('The ID of a product category to retrieve products in it.'),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A product category's ID."))),
              v.description('The ID of product categories to retrieve products in them.'),
            ),
          ]),
          variants: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  sku: v.union([
                    v.pipe(v.string(), v.description("The variant's SKU.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description('A variant SKU.'))),
                      v.description("The variant's SKUs."),
                    ),
                  ]),
                  manage_inventory: v.pipe(
                    v.boolean(),
                    v.description("Filter by whether Medusa manages the variant's inventory."),
                  ),
                  allow_backorder: v.pipe(
                    v.boolean(),
                    v.description('Filter by whether backorders are allowed for the variant.'),
                  ),
                  product_id: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's product ID.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("A variant's product ID."))),
                      v.description("Filter by the variant's product IDs."),
                    ),
                  ]),
                  q: v.pipe(
                    v.string(),
                    v.description("Search term to filter the variant's searchable properties."),
                  ),
                  id: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's ID.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("A variant's ID."))),
                      v.description("Filter by the variant's IDs."),
                    ),
                  ]),
                  options: v.pipe(
                    v.partial(
                      v.object({
                        value: v.pipe(v.string(), v.description("Filter by the option's value.")),
                        option_id: v.pipe(
                          v.string(),
                          v.description("Filter by the option's option ID."),
                        ),
                      }),
                    ),
                    v.description("Filter by the variant's options."),
                  ),
                  created_at: v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by exact value.')),
                          v.pipe(v.array(v.string()), v.description('Filter by exact value.')),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by not equal to the given value.'),
                        ),
                        $in: v.pipe(
                          v.array(v.string()),
                          v.description('Filter by values included in the given array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.string()),
                          v.description('Filter by values not included in the given array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by not equal to the given value.'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description('Filter by values greater than the given value.'),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to the given value.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description('Filter by values less than the given value.'),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description('Filter by values less than or equal to the given value.'),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find overlapping values.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description('Filter by whether a value exists or not.'),
                        ),
                      }),
                    ),
                    v.description("The variant's created at."),
                  ),
                  updated_at: v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by exact value.')),
                          v.pipe(v.array(v.string()), v.description('Filter by exact value.')),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by not equal to the given value.'),
                        ),
                        $in: v.pipe(
                          v.array(v.string()),
                          v.description('Filter by values included in the given array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.string()),
                          v.description('Filter by values not included in the given array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by not equal to the given value.'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description('Filter by values greater than the given value.'),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to the given value.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description('Filter by values less than the given value.'),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description('Filter by values less than or equal to the given value.'),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find overlapping values.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description('Filter by whether a value exists or not.'),
                        ),
                      }),
                    ),
                    v.description("The variant's updated at."),
                  ),
                  deleted_at: v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by exact value.')),
                          v.pipe(v.array(v.string()), v.description('Filter by exact value.')),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by not equal to the given value.'),
                        ),
                        $in: v.pipe(
                          v.array(v.string()),
                          v.description('Filter by values included in the given array.'),
                        ),
                        $nin: v.pipe(
                          v.array(v.string()),
                          v.description('Filter by values not included in the given array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by not equal to the given value.'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description('Filter by values greater than the given value.'),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to the given value.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description('Filter by values less than the given value.'),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description('Filter by values less than or equal to the given value.'),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find overlapping values.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $exists: v.pipe(
                          v.boolean(),
                          v.description('Filter by whether a value exists or not.'),
                        ),
                      }),
                    ),
                    v.description("The variant's deleted at."),
                  ),
                  limit: v.pipe(
                    v.number(),
                    v.description('Limit the number of items returned in the list.'),
                    v.metadata({ externalDocs: { url: '#pagination' } }),
                  ),
                  offset: v.pipe(
                    v.number(),
                    v.description('The number of items to skip when retrieving a list.'),
                    v.metadata({ externalDocs: { url: '#pagination' } }),
                  ),
                  order: v.pipe(
                    v.string(),
                    v.description(
                      'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                    ),
                    v.metadata({ externalDocs: { url: '#pagination' } }),
                  ),
                  with_deleted: v.pipe(v.boolean(), v.description("The variant's with deleted.")),
                  fields: v.pipe(
                    v.string(),
                    v.description(
                      'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                    ),
                    v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
                  ),
                  $and: v.pipe(
                    v.array(v.object({})),
                    v.description(
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    ),
                  ),
                  $or: v.pipe(
                    v.array(v.object({})),
                    v.description(
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    ),
                  ),
                }),
              ),
              v.description("The product's variants."),
            ),
            v.pipe(
              v.partial(
                v.object({
                  sku: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's sku.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("A variant's sku."))),
                      v.description("Filter by the variant's skus."),
                    ),
                  ]),
                  ean: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's ean.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("A variant's ean."))),
                      v.description("Filter by the variant's eans."),
                    ),
                  ]),
                  upc: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's upc.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("A variant's upc."))),
                      v.description("Filter by the variant's upcs."),
                    ),
                  ]),
                  barcode: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's barcode.")),
                    v.pipe(
                      v.array(v.pipe(v.string(), v.description("A variant's barcode."))),
                      v.description("Filter by the variant's barcodes."),
                    ),
                  ]),
                }),
              ),
              v.description('Filter the products by their variants.'),
            ),
          ]),
          country_code: v.pipe(v.string(), v.description("The product's country code.")),
          cart_id: v.pipe(v.string(), v.description("The product's cart id.")),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product's external ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('The external ID.'))),
              v.description('Filter by external IDs.'),
            ),
          ]),
          option_value_id: v.union([
            v.pipe(
              v.string(),
              v.description(
                'Filter by a product option value ID to retrieve products that have variants with that option value.',
              ),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('The product option value ID.'))),
              v.description(
                'Filter by product option value IDs to retrieve products that have variants with those option values.',
              ),
            ),
          ]),
          option_id: v.union([
            v.pipe(
              v.string(),
              v.description(
                'Filter by a product option ID to retrieve products that have variants with that option.',
              ),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('The product option ID.'))),
              v.description(
                'Filter by product option IDs to retrieve products that have variants with those options.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(StoreProductListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        region_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            ),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
        ),
        country_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            ),
          ),
        ),
        province: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
            ),
            v.metadata({
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
        ),
        cart_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegions: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the region's searchable properties."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a region's ID.")),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A region's ID."))),
              v.description('Filter by region IDs.'),
            ),
          ]),
          name: v.union([
            v.pipe(v.string(), v.description('Filter by a region name.')),
            v.pipe(
              v.array(v.pipe(v.string(), v.description("A region's name."))),
              v.description('Filter by region names.'),
            ),
          ]),
          currency_code: v.union([
            v.pipe(
              v.string(),
              v.description('Filter by a currency code to retrieve regions that use that code.'),
            ),
            v.pipe(
              v.array(v.pipe(v.string(), v.description('A currency code.'))),
              v.description(
                'Filter by currency codes to retrieve regions that use one of these codes.',
              ),
            ),
          ]),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before retrieving the returned items.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items.')),
          }),
          v.description('The paginated list of regions.'),
        ),
        v.pipe(
          v.object({
            regions: v.pipe(v.array(StoreRegionSchema), v.description('The list of regions.')),
          }),
          v.description('The paginated list of regions.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(v.pipe(v.object({ region: StoreRegionSchema }), v.description("The region's details.")))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasons: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        v.pipe(
          v.object({
            limit: v.pipe(v.number(), v.description('The maximum number of items returned.')),
            offset: v.pipe(
              v.number(),
              v.description('The number of items skipped before retrieving the returned items.'),
            ),
            count: v.pipe(v.number(), v.description('The total number of items.')),
          }),
          v.description('The paginated list of return reasons.'),
        ),
        v.pipe(
          v.object({
            return_reasons: v.pipe(
              v.array(StoreReturnReasonSchema),
              v.description('The list of return reasons.'),
            ),
          }),
          v.description('The paginated list of return reasons.'),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasonsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreReturnReasonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreReturns: t.procedure
    .input(
      v.object({
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        order_id: v.pipe(
          v.string(),
          v.description('The ID of the order this return is created for.'),
        ),
        items: v.pipe(v.array(StoreCreateReturnItemSchema), v.description("The return's items.")),
        return_shipping: StoreCreateReturnShippingSchema,
        note: v.optional(
          v.pipe(v.string(), v.description('A note with more details about the return.')),
        ),
        receive_now: v.optional(
          v.pipe(v.boolean(), v.description('Whether to mark the return as received.')),
        ),
        location_id: v.optional(
          v.pipe(v.string(), v.description('The ID of the location that items are returned to.')),
        ),
      }),
    )
    .output(StoreReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreSearch: t.procedure
    .input(
      v.object({
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        body: v.union([
          v.pipe(
            v.object({
              queries: v.pipe(
                v.array(
                  v.intersect([
                    v.pipe(
                      v.object({
                        entity: v.pipe(
                          v.string(),
                          v.description(
                            'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                          ),
                        ),
                        fields: v.optional(
                          v.pipe(
                            v.array(v.pipe(v.string(), v.description("A field's dotted path."))),
                            v.description(
                              'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                            ),
                          ),
                        ),
                        filters: v.optional(
                          v.intersect([
                            v.pipe(
                              v.partial(
                                v.object({
                                  $and: v.pipe(
                                    v.array(v.object({})),
                                    v.description(
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                    ),
                                  ),
                                  $or: v.pipe(
                                    v.array(v.object({})),
                                    v.description(
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                    ),
                                  ),
                                  $not: v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          $and: v.pipe(
                                            v.array(v.object({})),
                                            v.description(
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                            ),
                                          ),
                                          $or: v.pipe(
                                            v.array(v.object({})),
                                            v.description(
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                            ),
                                          ),
                                          $not: v.intersect([
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  $and: v.pipe(
                                                    v.array(v.object({})),
                                                    v.description(
                                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                    ),
                                                  ),
                                                  $or: v.pipe(
                                                    v.array(v.object({})),
                                                    v.description(
                                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                    ),
                                                  ),
                                                  $not: v.intersect([
                                                    v.pipe(
                                                      v.partial(
                                                        v.object({
                                                          $and: v.pipe(
                                                            v.array(v.object({})),
                                                            v.description(
                                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                            ),
                                                          ),
                                                          $or: v.pipe(
                                                            v.array(v.object({})),
                                                            v.description(
                                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                            ),
                                                          ),
                                                          $not: v.intersect([
                                                            v.pipe(
                                                              v.object({}),
                                                              v.description(
                                                                'Filter by values not matching the conditions in this parameter.',
                                                              ),
                                                            ),
                                                            v.pipe(
                                                              v.object({}),
                                                              v.description(
                                                                'Filter by values not matching the conditions in this parameter.',
                                                              ),
                                                            ),
                                                          ]),
                                                          q: v.pipe(
                                                            v.string(),
                                                            v.description(
                                                              'The free-text query to match the documents against.',
                                                            ),
                                                          ),
                                                        }),
                                                      ),
                                                      v.description(
                                                        'Filter by values not matching the conditions in this parameter.',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.object({}),
                                                      v.description(
                                                        'Filter by values not matching the conditions in this parameter.',
                                                      ),
                                                    ),
                                                  ]),
                                                  q: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The free-text query to match the documents against.',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Filter by values not matching the conditions in this parameter.',
                                              ),
                                            ),
                                            v.pipe(
                                              v.object({}),
                                              v.description(
                                                'Filter by values not matching the conditions in this parameter.',
                                              ),
                                            ),
                                          ]),
                                          q: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The free-text query to match the documents against.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Filter by values not matching the conditions in this parameter.',
                                      ),
                                    ),
                                    v.pipe(
                                      v.object({}),
                                      v.description(
                                        'Filter by values not matching the conditions in this parameter.',
                                      ),
                                    ),
                                  ]),
                                  q: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The free-text query to match the documents against.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'The filters to apply, including the free-text query as `q`.',
                              ),
                            ),
                            v.pipe(
                              v.object({}),
                              v.description(
                                'The filters to apply, including the free-text query as `q`.',
                              ),
                            ),
                          ]),
                        ),
                        pagination: v.optional(SearchPaginationSchema),
                      }),
                      v.description(
                        "A single query to run against one of the store's search indexes.",
                      ),
                    ),
                    v.pipe(
                      v.partial(v.object({ search_options: SearchOptionsSchema })),
                      v.description(
                        'The options changing how the query is matched, scored, and aggregated.',
                      ),
                    ),
                  ]),
                ),
                v.description('The queries to run, in the order their results are returned in.'),
              ),
            }),
            v.description('A batch of queries to run in one round-trip to the search engine.'),
          ),
          v.intersect([
            v.pipe(
              v.object({
                entity: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                  ),
                ),
                fields: v.optional(
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description("A field's dotted path."))),
                    v.description(
                      'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                    ),
                  ),
                ),
                filters: v.optional(
                  v.intersect([
                    v.pipe(
                      v.partial(
                        v.object({
                          $and: v.pipe(
                            v.array(v.object({})),
                            v.description(
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                            ),
                          ),
                          $or: v.pipe(
                            v.array(v.object({})),
                            v.description(
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                            ),
                          ),
                          $not: v.intersect([
                            v.pipe(
                              v.partial(
                                v.object({
                                  $and: v.pipe(
                                    v.array(v.object({})),
                                    v.description(
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                    ),
                                  ),
                                  $or: v.pipe(
                                    v.array(v.object({})),
                                    v.description(
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                    ),
                                  ),
                                  $not: v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          $and: v.pipe(
                                            v.array(v.object({})),
                                            v.description(
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                            ),
                                          ),
                                          $or: v.pipe(
                                            v.array(v.object({})),
                                            v.description(
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                            ),
                                          ),
                                          $not: v.intersect([
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  $and: v.pipe(
                                                    v.array(v.object({})),
                                                    v.description(
                                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                    ),
                                                  ),
                                                  $or: v.pipe(
                                                    v.array(v.object({})),
                                                    v.description(
                                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                    ),
                                                  ),
                                                  $not: v.intersect([
                                                    v.pipe(
                                                      v.partial(
                                                        v.object({
                                                          $and: v.pipe(
                                                            v.array(v.object({})),
                                                            v.description(
                                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                            ),
                                                          ),
                                                          $or: v.pipe(
                                                            v.array(v.object({})),
                                                            v.description(
                                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                            ),
                                                          ),
                                                          $not: v.intersect([
                                                            v.pipe(
                                                              v.object({}),
                                                              v.description(
                                                                'Filter by values not matching the conditions in this parameter.',
                                                              ),
                                                            ),
                                                            v.pipe(
                                                              v.object({}),
                                                              v.description(
                                                                'Filter by values not matching the conditions in this parameter.',
                                                              ),
                                                            ),
                                                          ]),
                                                          q: v.pipe(
                                                            v.string(),
                                                            v.description(
                                                              'The free-text query to match the documents against.',
                                                            ),
                                                          ),
                                                        }),
                                                      ),
                                                      v.description(
                                                        'Filter by values not matching the conditions in this parameter.',
                                                      ),
                                                    ),
                                                    v.pipe(
                                                      v.object({}),
                                                      v.description(
                                                        'Filter by values not matching the conditions in this parameter.',
                                                      ),
                                                    ),
                                                  ]),
                                                  q: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The free-text query to match the documents against.',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Filter by values not matching the conditions in this parameter.',
                                              ),
                                            ),
                                            v.pipe(
                                              v.object({}),
                                              v.description(
                                                'Filter by values not matching the conditions in this parameter.',
                                              ),
                                            ),
                                          ]),
                                          q: v.pipe(
                                            v.string(),
                                            v.description(
                                              'The free-text query to match the documents against.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Filter by values not matching the conditions in this parameter.',
                                      ),
                                    ),
                                    v.pipe(
                                      v.object({}),
                                      v.description(
                                        'Filter by values not matching the conditions in this parameter.',
                                      ),
                                    ),
                                  ]),
                                  q: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The free-text query to match the documents against.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Filter by values not matching the conditions in this parameter.',
                              ),
                            ),
                            v.pipe(
                              v.object({}),
                              v.description(
                                'Filter by values not matching the conditions in this parameter.',
                              ),
                            ),
                          ]),
                          q: v.pipe(
                            v.string(),
                            v.description('The free-text query to match the documents against.'),
                          ),
                        }),
                      ),
                      v.description('The filters to apply, including the free-text query as `q`.'),
                    ),
                    v.pipe(
                      v.object({}),
                      v.description('The filters to apply, including the free-text query as `q`.'),
                    ),
                  ]),
                ),
                pagination: v.optional(SearchPaginationSchema),
              }),
              v.description("A single query to run against one of the store's search indexes."),
            ),
            v.pipe(
              v.partial(v.object({ search_options: SearchOptionsSchema })),
              v.description(
                'The options changing how the query is matched, scored, and aggregated.',
              ),
            ),
          ]),
        ]),
      }),
    )
    .output(
      v.pipe(
        v.object({
          results: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  hits: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                            ),
                          ),
                          score: v.optional(
                            v.pipe(
                              v.number(),
                              v.description(
                                "The hit's relevance score. It's only returned when the query enables `include_score`.",
                              ),
                            ),
                          ),
                          document: v.pipe(
                            v.object({}),
                            v.description(
                              'The retrievable fields the search engine returned for this document.',
                            ),
                          ),
                          highlights: v.optional(
                            v.pipe(
                              v.object({}),
                              v.description(
                                "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                              ),
                            ),
                          ),
                        }),
                        v.description('A document matching the query.'),
                      ),
                    ),
                    v.description(
                      "The documents matching the query, ordered by the query's sort or by relevance.",
                    ),
                  ),
                  facets: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'The computed facets, keyed by the field they were requested on.',
                      ),
                    ),
                  ),
                  metadata: SearchResultMetadataSchema,
                  provider_metadata: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'Extra details the search provider returned, passed through as-is.',
                      ),
                    ),
                  ),
                }),
                v.description('The results of one of the posted queries.'),
              ),
            ),
            v.description('The results of the posted queries, in the order they were sent in.'),
          ),
        }),
        v.description('The results of the search queries.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreShippingOptions: t.procedure
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
        ),
        cart_id: v.pipe(
          v.string(),
          v.description('The ID of the cart to retrieve its shipping options.'),
        ),
        $and: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
        ),
        $or: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
        ),
        is_return: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the shipping option can be used for returns.'),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreShippingOptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreShippingOptionsIdCalculate: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        cart_id: v.pipe(
          v.string(),
          v.description('The ID of the cart the shipping option is used in.'),
        ),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "Custom data that's useful for the fulfillment provider to calculate the price.",
            ),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreShippingOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          currency_code: v.pipe(
            v.string(),
            v.description("Filter by the store credit account's currency code."),
            v.metadata({ examples: ['usd'] }),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a store credit account's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.boolean(),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a store credit account's update date."),
          ),
          limit: v.pipe(
            v.number(),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.number(),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          $and: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.array(v.object({})),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          with_deleted: v.pipe(
            v.boolean(),
            v.description('Whether to include deleted records in the result.'),
          ),
        }),
      ),
    )
    .output(StoreStoreCreditAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreStoreCreditAccountsClaim: t.procedure
    .input(
      v.object({
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
        code: v.pipe(v.string(), v.description("The store credit account's code.")),
      }),
    )
    .output(StoreClaimStoreCreditAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccountsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    )
    .output(StoreStoreCreditAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
