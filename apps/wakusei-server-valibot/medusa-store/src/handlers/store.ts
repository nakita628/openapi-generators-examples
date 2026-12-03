import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SearchResultMetadataSchema,
  StoreCartResponseSchema,
  StoreCartSchema,
  StoreClaimStoreCreditAccountResponseSchema,
  StoreCollectionResponseSchema,
  StoreCollectionSchema,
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
} from '../components'

export const postStoreCarts = os
  .route({
    method: 'POST',
    path: '/store/carts',
    tags: ['Carts'],
    summary: 'Create Cart',
    description: 'Create a cart.',
  })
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
    }),
  )
  .output(StoreCartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCartsId = os
  .route({
    method: 'GET',
    path: '/store/carts/{id}',
    tags: ['Carts'],
    summary: 'Get a Cart',
    description:
      "Retrieve a cart by its ID. You can expand the cart's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsId = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}',
    tags: ['Carts'],
    summary: 'Update a Cart',
    description:
      "Update a cart's details. This unsets the payment methods chosen before, and the customer would have to choose them again. Also, if the customer has chosen a shipping method whose option isn't valid for the cart's shipping address anymore, the shipping method will be unset. For example, if the shipping option is valid only in the US geo zone, and the shipping address's country code is `DE`, the shipping method will be unset.",
  })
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
  .output(v.pipe(v.object({ cart: StoreCartSchema }), v.description("The updated cart's details.")))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdComplete = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/complete',
    tags: ['Carts'],
    summary: 'Complete Cart',
    description: 'Complete a cart and place an order.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdCustomer = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/customer',
    tags: ['Carts'],
    summary: "Change Cart's Customer to Logged-in Customer",
    description:
      "Change the cart's customer to the currently logged-in customer. This is useful when you create the cart for a guest customer, then they log in with their account.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdGiftCards = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/gift-cards',
    tags: ['Carts'],
    summary: 'Add Gift Card to Cart',
    description: 'Add a Gift Card to a cart',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoreCartsIdGiftCards = os
  .route({
    method: 'DELETE',
    path: '/store/carts/{id}/gift-cards',
    tags: ['Carts'],
    summary: 'Remove Gift Card from Cart',
    description: 'Remove a Gift Card from a cart.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdLineItems = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/line-items',
    tags: ['Carts'],
    summary: 'Add Line Item to Cart',
    description: 'Add a product variant as a line item in the cart.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdLineItemsLineId = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/line-items/{line_id}',
    tags: ['Carts'],
    summary: 'Update a Line Item in a Cart',
    description: "Update a line item's details in the cart.",
  })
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
  .output(StoreCartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoreCartsIdLineItemsLineId = os
  .route({
    method: 'DELETE',
    path: '/store/carts/{id}/line-items/{line_id}',
    tags: ['Carts'],
    summary: 'Remove Line Item from Cart',
    description: 'Remove a line item from a cart.',
  })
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
              parent: v.pipe(StoreCartSchema, v.description('The cart that the item belonged to.')),
            }),
          ),
          v.description("The deletion's details."),
        ),
      ]),
      v.description("The deletion's details."),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdPromotions = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/promotions',
    tags: ['Carts'],
    summary: 'Add Promotions to Cart',
    description: 'Add a list of promotions to a cart.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoreCartsIdPromotions = os
  .route({
    method: 'DELETE',
    path: '/store/carts/{id}/promotions',
    tags: ['Carts'],
    summary: 'Remove Promotions from Cart',
    description: 'Remove a list of promotions from a cart.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdShippingMethods = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/shipping-methods',
    tags: ['Carts'],
    summary: 'Add Shipping Method to Cart',
    description:
      "Add a shipping method to a cart. Use this API route when the customer chooses their preferred shipping option.\n\nIf the chosen shipping option's `price_type` is `calculated`, its price is computed by the associated fulfillment provider when it's added to the cart. If the provider fails to calculate the price, this route returns an error.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdStoreCredits = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/store-credits',
    tags: ['Carts'],
    summary: 'Add Store Credit to Cart',
    description: 'Add a Store Credit to a cart',
  })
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
      amount: v.pipe(v.number(), v.description('The amount of store credits to add to the cart.')),
    }),
  )
  .output(StoreCartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCartsIdTaxes = os
  .route({
    method: 'POST',
    path: '/store/carts/{id}/taxes',
    tags: ['Carts'],
    summary: 'Calculate Cart Taxes',
    description:
      "Calculate the cart's tax lines and amounts.\n\nMedusa recalculates a cart's tax lines automatically on cart changes when the cart's region has `automatic_taxes` enabled, so you typically don't need to use this route. Use this route to force a recalculation, such as when `automatic_taxes` is disabled, which also triggers a fresh calculation from your third-party tax provider, if you use one.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCollections = os
  .route({
    method: 'GET',
    path: '/store/collections',
    tags: ['Collections'],
    summary: 'List Collections',
    description:
      'Retrieve a list of collections. The collections can be filtered by fields such as `handle`. The collections can also be sorted or paginated.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      title: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a collection's title.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A title.'))),
            ),
            v.description('Filter by collection titles.'),
          ),
        ]),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the collection's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the collection's update date."),
        ),
      ),
      handle: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a collection's handle.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A handle.'))),
            ),
            v.description('Filter by collection handles.'),
          ),
        ]),
      ),
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("Search term to filter the collection's searchable properties."),
        ),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
        ),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a collection's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("The collection's ID."))),
            ),
            v.description('Filter by collection IDs.'),
          ),
        ]),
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
      external_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a collection's external id.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A collection's external id."))),
            ),
            v.description('Filter by collection external ids.'),
          ),
        ]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCollectionsId = os
  .route({
    method: 'GET',
    path: '/store/collections/{id}',
    tags: ['Collections'],
    summary: 'Get a Collection',
    description:
      "Retrieve a collection by its ID. You can expand the collection's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCurrencies = os
  .route({
    method: 'GET',
    path: '/store/currencies',
    tags: ['Currencies'],
    summary: 'List Currencies',
    description:
      'Retrieve a list of currencies. The currencies can be filtered by fields such as `code`. The currencies can also be sorted or paginated.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("Search term to filter the currency's searchable properties."),
        ),
      ),
      code: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a currency code.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A currency code.'))),
            ),
            v.description('Filter by currency codes.'),
          ),
        ]),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
  .output(StoreCurrencyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCurrenciesCode = os
  .route({
    method: 'GET',
    path: '/store/currencies/{code}',
    tags: ['Currencies'],
    summary: 'Get a Currency',
    description:
      "Retrieve a currency by its code. You can expand the currency's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCustomers = os
  .route({
    method: 'POST',
    path: '/store/customers',
    tags: ['Customers'],
    summary: 'Register Customer',
    description:
      'Register a customer. Use the `/auth/customer/emailpass/register` API route first to retrieve the registration token and pass it in the header of the request.',
  })
  .input(
    v.object({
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
      email: v.optional(
        v.pipe(v.pipe(v.string(), v.email()), v.description("The customer's email.")),
      ),
      company_name: v.optional(v.pipe(v.string(), v.description("The customer's company name."))),
      first_name: v.optional(v.pipe(v.string(), v.description("The customer's first name."))),
      last_name: v.optional(v.pipe(v.string(), v.description("The customer's last name."))),
      phone: v.optional(v.pipe(v.string(), v.description("The customer's phone."))),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description("The customer's metadata, can hold custom key-value pairs."),
          v.metadata({
            externalDocs: {
              url: 'https://docs.medusajs.com/api/store#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
      ),
    }),
  )
  .output(StoreCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCustomersMe = os
  .route({
    method: 'GET',
    path: '/store/customers/me',
    tags: ['Customers'],
    summary: 'Get Logged-in Customer',
    description:
      "Retrieve the logged-in customer. You can expand the customer's relations or select the fields that should be returned.",
  })
  .input(
    v.object({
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
  .output(StoreCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCustomersMe = os
  .route({
    method: 'POST',
    path: '/store/customers/me',
    tags: ['Customers'],
    summary: 'Update Customer',
    description: "Update the logged-in customer's details.",
  })
  .input(
    v.object({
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
      company_name: v.optional(v.pipe(v.string(), v.description("The customer's company name."))),
      first_name: v.optional(v.pipe(v.string(), v.description("The customer's first name."))),
      last_name: v.optional(v.pipe(v.string(), v.description("The customer's last name."))),
      phone: v.optional(v.pipe(v.string(), v.description("The customer's phone."))),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description("The customer's metadata, can hold custom key-value pairs."),
          v.metadata({
            externalDocs: {
              url: 'https://docs.medusajs.com/api/store#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
      ),
    }),
  )
  .output(StoreCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCustomersMeAddresses = os
  .route({
    method: 'GET',
    path: '/store/customers/me/addresses',
    tags: ['Customers'],
    summary: "List Customer's Addresses",
    description:
      'Retrieve the addresses of the logged-in customer. The addresses can be filtered by fields such as `country_code`. The addresses can also be sorted or paginated.',
  })
  .input(
    v.object({
      city: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a city.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A city.'))),
            ),
            v.description('Filter by cities.'),
          ),
        ]),
      ),
      postal_code: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a postal code.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A postal code.'))),
            ),
            v.description('Filter by postal codes.'),
          ),
        ]),
      ),
      country_code: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a country code.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A country code.'))),
            ),
            v.description('Filter by country codes.'),
          ),
        ]),
      ),
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("Search term to filter the address's searchable properties."),
        ),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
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
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Limit the number of items returned in the list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          ),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description("The customer's with deleted."),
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
  .output(StoreCustomerAddressListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCustomersMeAddresses = os
  .route({
    method: 'POST',
    path: '/store/customers/me/addresses',
    tags: ['Customers'],
    summary: 'Create Address for Logged-In Customer',
    description: 'Create an address for the logged-in customer.',
  })
  .input(
    v.object({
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreCustomersMeAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/store/customers/me/addresses/{address_id}',
    tags: ['Customers'],
    summary: "Get Customer's Address",
    description:
      "Retrieve an address of the logged-in customer. You can expand the address's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreCustomersMeAddressesAddressId = os
  .route({
    method: 'POST',
    path: '/store/customers/me/addresses/{address_id}',
    tags: ['Customers'],
    summary: "Update Customer's Address",
    description: "Update the logged-in customer's address.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoreCustomersMeAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/store/customers/me/addresses/{address_id}',
    tags: ['Customers'],
    summary: "Remove Customer's Address",
    description: 'Remove an address of the logged-in customer.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreGiftCardsIdOrCode = os
  .route({
    method: 'GET',
    path: '/store/gift-cards/{idOrCode}',
    tags: ['Gift Cards'],
    summary: 'Get a Gift Card',
    description:
      "Retrieve a gift card by its ID or code. You can expand the gift card's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreLocales = os
  .route({
    method: 'GET',
    path: '/store/locales',
    tags: ['Locales'],
    summary: 'List Locales',
    description:
      'Retrieve the list of supported locales. You can use this list to allow customers to select their preferred locale in your storefront.',
  })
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
    }),
  )
  .output(StoreLocaleListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreOrders = os
  .route({
    method: 'GET',
    path: '/store/orders',
    tags: ['Orders'],
    summary: "List Logged-in Customer's Orders",
    description:
      'Retrieve the orders of the logged-in customer. The orders can be filtered by fields such as `id`. The orders can also be sorted or paginated.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by an order ID.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('An order ID.'))),
            ),
            v.description('Filter by order IDs.'),
          ),
        ]),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description("The order's $and."),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description("The order's $or."),
        ),
      ),
      status: v.optional(
        v.union([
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
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
            ),
            v.description("The order's status."),
          ),
        ]),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreOrdersId = os
  .route({
    method: 'GET',
    path: '/store/orders/{id}',
    tags: ['Orders'],
    summary: 'Get an Order',
    description:
      "Retrieve an order by its ID. You can expand the order's relations or select the fields that should be returned. This API route doesn't require customer authentication, so that guest customers can view their order confirmation page after placing an order. To restrict access to this API route, refer to the [Restrict Order Retrieval guide](https://docs.medusajs.com/resources/commerce-modules/order/secure-order-retrieval).",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreOrdersIdTransferAccept = os
  .route({
    method: 'POST',
    path: '/store/orders/{id}/transfer/accept',
    tags: ['Orders'],
    summary: 'Accept Order Transfer',
    description:
      "Accept an order to be transfered to a customer's account, which was specified when the transfer request was created. The transfer is requested previously either by the customer using the [Request Order Transfer Store API route](https://docs.medusajs.com/api/store#orders_postordersidtransferrequest), or by the admin using the [Request Order Transfer Admin API route](https://docs.medusajs.com/api/admin#orders_postordersidtransferrequest).",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreOrdersIdTransferCancel = os
  .route({
    method: 'POST',
    path: '/store/orders/{id}/transfer/cancel',
    tags: ['Orders'],
    summary: 'Cancel Order Transfer',
    description:
      'Cancel an order transfer that the logged-in customer previously requested using the [Request Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferrequest) API route.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreOrdersIdTransferDecline = os
  .route({
    method: 'POST',
    path: '/store/orders/{id}/transfer/decline',
    tags: ['Orders'],
    summary: 'Decline Order Transfer',
    description:
      'Decline an order transfer previously requested, typically by the admin user using the [Request Order Transfer Admin API route](https://docs.medusajs.com/api/admin#orders_postordersidtransferrequest).',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreOrdersIdTransferRequest = os
  .route({
    method: 'POST',
    path: '/store/orders/{id}/transfer/request',
    tags: ['Orders'],
    summary: 'Request Order Transfer',
    description:
      "Request an order to be transfered to the logged-in customer's account. The transfer is confirmed using the [Accept Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferaccept) API route.",
  })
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
      update_order_email: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
          ),
        ),
      ),
    }),
  )
  .output(StoreOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStorePaymentCollections = os
  .route({
    method: 'POST',
    path: '/store/payment-collections',
    tags: ['Payment Collections'],
    summary: 'Create Payment Collection',
    description:
      "Create a payment collection for a cart. This is used during checkout, where the payment collection holds the cart's payment sessions.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStorePaymentCollectionsIdPaymentSessions = os
  .route({
    method: 'POST',
    path: '/store/payment-collections/{id}/payment-sessions',
    tags: ['Payment Collections'],
    summary: 'Initialize Payment Session of a Payment Collection',
    description:
      "Initialize and add a payment session to a payment collection. This is used during checkout, where you create a payment collection for the cart, then initialize a payment session for the payment provider that the customer chooses.\nIt's highly recommended to have an amount greater than `0` in the payment collection, as some payment providers, such as Stripe, require a non-zero amount to create a payment session. Otherwise, an error will be thrown on the payment provider's side.\nIn cases where you want to create a payment session for a payment collection with an amount of `0`, you can use the Manual System Payment Provider instead of third-party payment providers. The Manual System Payment Provider is built into Medusa and allows you to create payment sessions without interacting with an external payment provider.\nMake sure to configure the Manual System Payment Provider in your store's region. Learn more in the [Manage Region](https://docs.medusajs.com/user-guide/settings/regions#edit-region-details) Merchant Guide.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStorePaymentCollectionsIdPaymentSessionsSessionId = os
  .route({
    method: 'POST',
    path: '/store/payment-collections/{id}/payment-sessions/{session_id}',
    tags: ['Payment Collections'],
    summary: 'Update Payment Session',
    description:
      "Update a payment session's client data, such as payment details collected by the payment provider's checkout component. The data is merged into the session's `data.client`.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorePaymentProviders = os
  .route({
    method: 'GET',
    path: '/store/payment-providers',
    tags: ['Payment Providers'],
    summary: 'List Payment Providers',
    description:
      'Retrieve a list of payment providers. You must provide the `region_id` query parameter to retrieve the payment providers enabled in that region.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductCategories = os
  .route({
    method: 'GET',
    path: '/store/product-categories',
    tags: ['Product Categories'],
    summary: 'List Product Categories',
    description:
      'Retrieve a list of product categories. The product categories can be filtered by fields such as `id`. The product categories can also be sorted or paginated.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("Search term to filter the product category's properties."),
        ),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product category's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product category ID.'))),
            ),
            v.description('Filter by product category IDs.'),
          ),
        ]),
      ),
      description: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
            ),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A description.'))),
            ),
            v.description(
              'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
            ),
          ),
        ]),
      ),
      handle: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a category's handle.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A handle.'))),
            ),
            v.description('Filter by category handles.'),
          ),
        ]),
      ),
      parent_category_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description('The ID of a category to retrieve its child categories.'),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product category's ID."))),
            ),
            v.description('The ID of categories to retrieve their child categories.'),
          ),
        ]),
      ),
      include_ancestors_tree: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          ),
        ),
      ),
      include_descendants_tree: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          ),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the category's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the category's update date."),
        ),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description("The product category's $or."),
        ),
      ),
      name: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a product category name.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product category name.'))),
            ),
            v.description('Filter by product category names.'),
          ),
        ]),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
      external_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product category's external id.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product category's external id."))),
            ),
            v.description('Filter by product category external ids.'),
          ),
        ]),
      ),
    }),
  )
  .output(StoreProductCategoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductCategoriesId = os
  .route({
    method: 'GET',
    path: '/store/product-categories/{id}',
    tags: ['Product Categories'],
    summary: 'Get a Product Category',
    description:
      "Retrieve a product category by its ID. You can expand the product category's relations or select the fields that should be returned.",
  })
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
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          ),
        ),
      ),
      include_descendants_tree: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductOptions = os
  .route({
    method: 'GET',
    path: '/store/product-options',
    tags: ['Product Options'],
    summary: 'List Product Options',
    description:
      'Retrieve a list of product options. The product options can be filtered by fields such as `id`. The product options can also be sorted or paginated.',
  })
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
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("A search term to filter the product option's searchable fields."),
        ),
      ),
      title: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by the product option's title.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product option title.'))),
            ),
            v.description('Filter by multiple product option titles.'),
          ),
        ]),
      ),
      is_exclusive: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Filter by whether the product option is exclusive to a product or global.',
          ),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                  ),
                  v.description('Filter by an exact match.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by a product option's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                  ),
                  v.description('Filter by an exact match.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by a product option's update date."),
        ),
      ),
      deleted_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                  ),
                  v.description('Filter by an exact match.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by a product option's deletion date."),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Limit the number of items returned in the list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          ),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description("The product option's with deleted."),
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
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product option's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("The product option's ID."))),
            ),
            v.description('Filter by product option IDs.'),
          ),
        ]),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductOptionsId = os
  .route({
    method: 'GET',
    path: '/store/product-options/{id}',
    tags: ['Product Options'],
    summary: 'Get a Product Option',
    description:
      "Retrieve a product option by its ID. You can expand the product option's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductTags = os
  .route({
    method: 'GET',
    path: '/store/product-tags',
    tags: ['Product Tags'],
    summary: 'List Product Tags',
    description:
      'Retrieve a list of product tags. The product tags can be filtered by fields such as `id`. The product tags can also be sorted or paginated.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          ),
          v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      q: v.optional(
        v.pipe(v.string(), v.description("Query to search product tag's searchable fields.")),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product tag's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product tag's ID."))),
            ),
            v.description('Filter by product tag IDs.'),
          ),
        ]),
      ),
      value: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product tag's value.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product tag's value."))),
            ),
            v.description('Filter by product tag values.'),
          ),
        ]),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the tag's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the tag's update date."),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
      external_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product tag's external ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product tag's external ID."))),
            ),
            v.description('Filter by product tag external IDs.'),
          ),
        ]),
      ),
    }),
  )
  .output(StoreProductTagListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductTagsId = os
  .route({
    method: 'GET',
    path: '/store/product-tags/{id}',
    tags: ['Product Tags'],
    summary: 'Get a Product Tag',
    description:
      "Retrieve a product tag by its ID. You can expand the product tag's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductTypes = os
  .route({
    method: 'GET',
    path: '/store/product-types',
    tags: ['Product Types'],
    summary: 'List Product Types',
    description:
      'Retrieve a list of product types. The product types can be filtered by fields such as `id`. The product types can also be sorted or paginated.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          ),
          v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      q: v.optional(
        v.pipe(v.string(), v.description("Query to search the product type's searchable fields.")),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product type's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product type's ID."))),
            ),
            v.description('Filter by product type IDs.'),
          ),
        ]),
      ),
      value: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product type's value.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product type's value."))),
            ),
            v.description('Filter by product type values.'),
          ),
        ]),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the type's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the type's update date."),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
      external_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product type's external ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product type's external ID."))),
            ),
            v.description('Filter by product type external IDs.'),
          ),
        ]),
      ),
    }),
  )
  .output(StoreProductTypeListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductTypesId = os
  .route({
    method: 'GET',
    path: '/store/product-types/{id}',
    tags: ['Product Types'],
    summary: 'Get a Product Type',
    description:
      "Retrieve a product type by its ID. You can expand the product type's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductVariants = os
  .route({
    method: 'GET',
    path: '/store/product-variants',
    tags: ['Product Variants'],
    summary: 'List Product Variants',
    description:
      'Retrieve a list of product variants. The product variants can be filtered by fields such as `id`. The product variants can also be sorted or paginated.',
  })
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
      sku: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product variant's sku.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("The product variant's sku."))),
            ),
            v.description('Filter by product variant skus.'),
          ),
        ]),
      ),
      manage_inventory: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Filter by whether Medusa manages inventory for the product variant.'),
        ),
      ),
      allow_backorder: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Filter by whether backorders are allowed for the product variant.'),
        ),
      ),
      product_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a product ID to retrieve its variants.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("The product's ID."))),
            ),
            v.description('Filter by product IDs to retrieve their variants.'),
          ),
        ]),
      ),
      q: v.optional(
        v.pipe(v.string(), v.description('Query to search variants by their searchable fields.')),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product variant's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("The product variant's ID."))),
            ),
            v.description('Filter by product variant IDs.'),
          ),
        ]),
      ),
      options: v.optional(
        v.pipe(
          v.partial(
            v.object({
              value: v.pipe(v.string(), v.description("The option's value.")),
              option_id: v.pipe(v.string(), v.description("The option's ID.")),
            }),
          ),
          v.description("Apply filters on the product variant's options."),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by exact value.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by exact value.'),
                ),
              ]),
              $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter by values included in the given array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter by values not included in the given array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
              $lt: v.pipe(v.string(), v.description('Filter by values less than the given value.')),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find overlapping values.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find contained values.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find contained values.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value exists or not.'),
              ),
            }),
          ),
          v.description("Filter by the product variant's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by exact value.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by exact value.'),
                ),
              ]),
              $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter by values included in the given array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter by values not included in the given array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
              $lt: v.pipe(v.string(), v.description('Filter by values less than the given value.')),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find overlapping values.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find contained values.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find contained values.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value exists or not.'),
              ),
            }),
          ),
          v.description("Filter by the product variant's last update date."),
        ),
      ),
      deleted_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by exact value.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by exact value.'),
                ),
              ]),
              $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter by values included in the given array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter by values not included in the given array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
              $lt: v.pipe(v.string(), v.description('Filter by values less than the given value.')),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find overlapping values.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find contained values.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description('Filter to apply on array properties to find contained values.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value exists or not.'),
              ),
            }),
          ),
          v.description("Filter by the product variant's deletion date."),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Limit the number of items returned in the list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          ),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description("The product variant's with deleted."),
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
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
    }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProducts = os
  .route({
    method: 'GET',
    path: '/store/products',
    tags: ['Products'],
    summary: 'List Products',
    description:
      "Retrieve a list of products. The products can be filtered by fields such as `id`. The products can also be sorted or paginated.\n\nYou can retrieve the content of the products translated to a specific locale either by passing the `locale` query parameter or by setting the `x-medusa-locale` header to the desired locale code in BCP 47 format. If you don't pass a locale, and your store has a default locale, the default locale will be used.\n\nWith localization, the products' content like title and description will be in the specified locale if a translation is available,  and fallback to the original content otherwise. Learn more in the [Localization](#localization) section.\n",
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("Search term to filter the product's searchable properties."),
        ),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a product ID.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product ID.'))),
            ),
            v.description('Filter by product IDs.'),
          ),
        ]),
      ),
      title: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a title.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A title.'))),
            ),
            v.description('Filter by titles.'),
          ),
        ]),
      ),
      handle: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a product handle.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product handle.'))),
            ),
            v.description('Filter by product handles.'),
          ),
        ]),
      ),
      is_giftcard: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether the product is a gift card.'),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.any(),
          v.description("Filter by a collection's ID to retrieve the products in it."),
          v.metadata({
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
              description: "Storefront guide: Retrieve a collection's products.",
            },
          }),
        ),
      ),
      tag_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product tag's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product tag ID.'))),
            ),
            v.description('Filter by product tag IDs.'),
          ),
        ]),
      ),
      type_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product type's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A product type ID.'))),
            ),
            v.description('Filter by product type IDs.'),
          ),
        ]),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the product's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('An exact match.'))),
                  ),
                  v.description('Filter by multiple exact matches.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value to match.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(v.string(), v.description('Filter by values not matching this parameter.')),
                v.pipe(
                  v.partial(
                    v.object({
                      $and: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by an exact match.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by multiple exact matches.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by values not matching this parameter.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description('Filter by values in this array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to not match'))),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                          ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The value to match.'))),
                        ),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.pipe(v.string(), v.description('The values to match.'))),
                        ),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'Filter by whether a value for this parameter exists (not `null`).',
                        ),
                      ),
                    }),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                  ),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('The values to match.'))),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by the product's update date."),
        ),
      ),
      region_id: v.optional(
        v.pipe(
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
      ),
      province: v.optional(
        v.pipe(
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
      ),
      sales_channel_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description('The ID of a sales channel to retrieve products in it.'),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A sales channel's ID."))),
            ),
            v.description('The IDs of sales channels to retrieve products in them.'),
          ),
        ]),
      ),
      category_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description('The ID of a product category to retrieve products in it.'),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A product category's ID."))),
            ),
            v.description('The ID of product categories to retrieve products in them.'),
          ),
        ]),
      ),
      variants: v.optional(
        v.intersect([
          v.pipe(
            v.partial(
              v.object({
                sku: v.union([
                  v.pipe(v.string(), v.description("The variant's SKU.")),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('A variant SKU.'))),
                    ),
                    v.description("The variant's SKUs."),
                  ),
                ]),
                manage_inventory: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description("Filter by whether Medusa manages the variant's inventory."),
                ),
                allow_backorder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Filter by whether backorders are allowed for the variant.'),
                ),
                product_id: v.union([
                  v.pipe(v.string(), v.description("Filter by the variant's product ID.")),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description("A variant's product ID."))),
                    ),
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
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description("A variant's ID."))),
                    ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by exact value.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by exact value.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by not equal to the given value.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description('Filter by values included in the given array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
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
                        v.description(
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                        ),
                      ),
                      $fulltext: v.pipe(
                        v.string(),
                        v.description('Filter to apply on full-text properties.'),
                      ),
                      $overlap: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find overlapping values.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find contained values.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find contained values.',
                        ),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by exact value.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by exact value.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by not equal to the given value.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description('Filter by values included in the given array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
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
                        v.description(
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                        ),
                      ),
                      $fulltext: v.pipe(
                        v.string(),
                        v.description('Filter to apply on full-text properties.'),
                      ),
                      $overlap: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find overlapping values.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find contained values.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find contained values.',
                        ),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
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
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $or: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.object({})),
                        ),
                        v.description(
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        ),
                      ),
                      $eq: v.union([
                        v.pipe(v.string(), v.description('Filter by exact value.')),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by exact value.'),
                        ),
                      ]),
                      $ne: v.pipe(
                        v.string(),
                        v.description('Filter by not equal to the given value.'),
                      ),
                      $in: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description('Filter by values included in the given array.'),
                      ),
                      $nin: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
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
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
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
                        v.description(
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                        ),
                      ),
                      $fulltext: v.pipe(
                        v.string(),
                        v.description('Filter to apply on full-text properties.'),
                      ),
                      $overlap: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find overlapping values.',
                        ),
                      ),
                      $contains: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find contained values.',
                        ),
                      ),
                      $contained: v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        v.description(
                          'Filter to apply on array properties to find contained values.',
                        ),
                      ),
                      $exists: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description('Filter by whether a value exists or not.'),
                      ),
                    }),
                  ),
                  v.description("The variant's deleted at."),
                ),
                limit: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Limit the number of items returned in the list.'),
                  v.metadata({ externalDocs: { url: '#pagination' } }),
                ),
                offset: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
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
                with_deleted: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description("The variant's with deleted."),
                ),
                fields: v.pipe(
                  v.string(),
                  v.description(
                    'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                  ),
                  v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
                ),
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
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
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description("A variant's sku."))),
                    ),
                    v.description("Filter by the variant's skus."),
                  ),
                ]),
                ean: v.union([
                  v.pipe(v.string(), v.description("Filter by the variant's ean.")),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description("A variant's ean."))),
                    ),
                    v.description("Filter by the variant's eans."),
                  ),
                ]),
                upc: v.union([
                  v.pipe(v.string(), v.description("Filter by the variant's upc.")),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description("A variant's upc."))),
                    ),
                    v.description("Filter by the variant's upcs."),
                  ),
                ]),
                barcode: v.union([
                  v.pipe(v.string(), v.description("Filter by the variant's barcode.")),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description("A variant's barcode."))),
                    ),
                    v.description("Filter by the variant's barcodes."),
                  ),
                ]),
              }),
            ),
            v.description('Filter the products by their variants.'),
          ),
        ]),
      ),
      country_code: v.optional(v.pipe(v.string(), v.description("The product's country code."))),
      cart_id: v.optional(v.pipe(v.string(), v.description("The product's cart id."))),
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
      external_id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a product's external ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('The external ID.'))),
            ),
            v.description('Filter by external IDs.'),
          ),
        ]),
      ),
      option_value_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'Filter by a product option value ID to retrieve products that have variants with that option value.',
            ),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('The product option value ID.'))),
            ),
            v.description(
              'Filter by product option value IDs to retrieve products that have variants with those option values.',
            ),
          ),
        ]),
      ),
      option_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'Filter by a product option ID to retrieve products that have variants with that option.',
            ),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('The product option ID.'))),
            ),
            v.description(
              'Filter by product option IDs to retrieve products that have variants with those options.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(StoreProductListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreProductsId = os
  .route({
    method: 'GET',
    path: '/store/products/{id}',
    tags: ['Products'],
    summary: 'Get a Product',
    description:
      "Retrieve a product by its ID. You can expand the product's relations or select the fields that should be returned.\n\nYou can retrieve the content of the product translated to a specific locale either by passing the `locale` query parameter or by setting the `x-medusa-locale` header to the desired locale code in BCP 47 format. If you don't pass a locale, and your store has a default locale, the default locale will be used.\n\nWith localization, the product's content like title and description will be in the specified locale if a translation is available,  and fallback to the original content otherwise. Learn more in the [Localization](#localization) section.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreRegions = os
  .route({
    method: 'GET',
    path: '/store/regions',
    tags: ['Regions'],
    summary: 'List Regions',
    description:
      'Retrieve a list of regions. The regions can be filtered by fields such as `id`. The regions can also be sorted or paginated.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      q: v.optional(
        v.pipe(
          v.string(),
          v.description("Search term to filter the region's searchable properties."),
        ),
      ),
      id: v.optional(
        v.union([
          v.pipe(v.string(), v.description("Filter by a region's ID.")),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A region's ID."))),
            ),
            v.description('Filter by region IDs.'),
          ),
        ]),
      ),
      name: v.optional(
        v.union([
          v.pipe(v.string(), v.description('Filter by a region name.')),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description("A region's name."))),
            ),
            v.description('Filter by region names.'),
          ),
        ]),
      ),
      currency_code: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.description('Filter by a currency code to retrieve regions that use that code.'),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.description('A currency code.'))),
            ),
            v.description(
              'Filter by currency codes to retrieve regions that use one of these codes.',
            ),
          ),
        ]),
      ),
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreRegionsId = os
  .route({
    method: 'GET',
    path: '/store/regions/{id}',
    tags: ['Regions'],
    summary: 'Get a Region',
    description:
      "Retrieve a region by its ID. You can expand the region's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreReturnReasons = os
  .route({
    method: 'GET',
    path: '/store/return-reasons',
    tags: ['Return Reasons'],
    summary: 'List Return Reasons',
    description:
      'Retrieve a list of return reasons. The return reasons can be sorted or paginated.',
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreReturnReasonsId = os
  .route({
    method: 'GET',
    path: '/store/return-reasons/{id}',
    tags: ['Return Reasons'],
    summary: 'Get a Return Reason',
    description:
      "Retrieve a return reason by its ID. You can expand the return reason's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreReturns = os
  .route({
    method: 'POST',
    path: '/store/returns',
    tags: ['Returns'],
    summary: 'Create Return',
    description:
      "Create a return for an order's items. The admin receives the return and process it from their side. This API route doesn't require customer authentication, so that guest customers can request a return for their orders. To restrict access to this API route, refer to the [Restrict Return Creation guide](https://docs.medusajs.com/resources/commerce-modules/order/secure-return-creation).",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreSearch = os
  .route({
    method: 'POST',
    path: '/store/search',
    tags: ['Search'],
    summary: 'Search Indexes',
    description:
      "Search the indexes that your application exposes to the storefront. An index is only searchable through this route once it's allowed with the `configureStoreSearch` middleware, and a query for any other index is answered with a `404` error. Pass a single query, or a `queries` array to run a batch of queries in one round-trip to the search engine. For an index whose entity is `product`, Medusa also restricts the results to published products in the sales channels of the request's publishable API key.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreShippingOptions = os
  .route({
    method: 'GET',
    path: '/store/shipping-options',
    tags: ['Shipping Options'],
    summary: 'List Shipping Options for Cart',
    description:
      "Retrieve a list of shipping options for a cart. The cart's ID is set in the required `cart_id` query parameter.\n\nThe shipping options also be sorted or paginated.\n\nFor a shipping option whose `price_type` is `calculated`, the returned `amount` isn't reliable, as its price is computed on the fly by the fulfillment provider. To retrieve its price, use the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).\n",
  })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      is_return: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreShippingOptionsIdCalculate = os
  .route({
    method: 'POST',
    path: '/store/shipping-options/{id}/calculate',
    tags: ['Shipping Options'],
    summary: 'Calculate Shipping Option Price',
    description:
      "Calculate the price of a shipping option in a cart. Use this API route for shipping options whose `price_type` is `calculated`, as their price isn't stored but computed on the fly by the associated fulfillment provider against the cart.\n\nIf the fulfillment provider fails to calculate the price, this route returns an error.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreStoreCreditAccounts = os
  .route({
    method: 'GET',
    path: '/store/store-credit-accounts',
    tags: ['Store Credit Accounts'],
    summary: "List Customer's Store Credit Accounts",
    description:
      "Retrieve the logged-in customer's store credit accounts. The store credit accounts can be filtered by fields such as `id`. The store credit accounts can also be sorted or paginated.",
  })
  .input(
    v.object({
      currency_code: v.optional(
        v.pipe(
          v.string(),
          v.description("Filter by the store credit account's currency code."),
          v.metadata({ examples: ['usd'] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                  ),
                  v.description('Filter by an exact match.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by a store credit account's creation date."),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.partial(
            v.object({
              $and: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $or: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.object({})),
                ),
                v.description(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              ),
              $eq: v.union([
                v.pipe(v.string(), v.description('Filter by an exact match.')),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                  ),
                  v.description('Filter by an exact match.'),
                ),
              ]),
              $ne: v.pipe(
                v.string(),
                v.description('Filter by values not equal to this parameter.'),
              ),
              $in: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                ),
                v.description('Filter by values in this array.'),
              ),
              $nin: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.description('Filter by values not in this array.'))),
                ),
                v.description('Filter by values not in this array.'),
              ),
              $not: v.union([
                v.pipe(
                  v.string(),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.object({}),
                  v.description('Filter by values not matching the conditions in this parameter.'),
                ),
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter by values not matching the conditions in this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter by values not matching the conditions in this parameter.'),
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
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that have overlapping values with this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that have overlapping values with this parameter.'),
              ),
              $contains: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Filter arrays that contain some of the values of this parameter.',
                      ),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain some of the values of this parameter.'),
              ),
              $contained: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Filter arrays that contain all values of this parameter.'),
                    ),
                  ),
                ),
                v.description('Filter arrays that contain all values of this parameter.'),
              ),
              $exists: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Filter by whether a value for this parameter exists (not `null`).'),
              ),
            }),
          ),
          v.description("Filter by a store credit account's update date."),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Limit the number of items returned in the list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The number of items to skip when retrieving a list.'),
          v.metadata({ externalDocs: { url: '#pagination' } }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          ),
          v.metadata({ externalDocs: { url: '#pagination' } }),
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
      $and: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        ),
      ),
      $or: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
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
      with_deleted: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include deleted records in the result.'),
        ),
      ),
    }),
  )
  .output(StoreStoreCreditAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoreStoreCreditAccountsClaim = os
  .route({
    method: 'POST',
    path: '/store/store-credit-accounts/claim',
    tags: ['Store Credit Accounts'],
    summary: 'Claim a Store Credit Account',
    description:
      'Claim a store credit account as the logged-in customer. The store credit account must not belong to another customer, and it must have amount available to claim. This is typically used to claim anonymous store credit accounts, such as those created for guest users or through gift cards.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoreStoreCreditAccountsId = os
  .route({
    method: 'GET',
    path: '/store/store-credit-accounts/{id}',
    tags: ['Store Credit Accounts'],
    summary: "Get Customer's Store Credit Account",
    description:
      "Retrieve logged-in customer's store credit account by its ID. You can expand the store credit account's relations or select the fields that should be returned.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
