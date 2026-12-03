import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ cart: StoreCartSchema }).meta({ description: "The updated cart's details." }))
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.xor([
      z
        .object({
          type: z
            .string()
            .default('order')
            .meta({
              description:
                'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
            }),
          order: StoreOrderSchema,
        })
        .meta({ description: "The created order's details." }),
      z
        .object({
          type: z
            .string()
            .default('cart')
            .meta({
              description:
                'The type of the returned object. In this case, the cart is returned because an error has occurred.',
            }),
          cart: StoreCartSchema,
          error: z
            .object({
              message: z.string().meta({ description: "The error's message." }),
              name: z.string().meta({ description: "The error's name." }),
              type: z
                .string()
                .meta({
                  description:
                    "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
                }),
            })
            .meta({ description: "The error's details." }),
        })
        .meta({ description: 'The details of why the cart completion failed.' }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      additional_data: z
        .object({})
        .meta({
          description:
            'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      code: z.string().meta({ description: "The gift card's code." }),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      code: z.string().meta({ description: 'The gift card code to remove from the cart.' }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      line_id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      line_id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z
          .object({
            id: z.string().meta({ description: 'The ID of the deleted line item.' }),
            object: z
              .string()
              .default('line-item')
              .meta({ description: 'The name of the deleted object.' }),
            deleted: z.boolean().meta({ description: 'Whether the item was deleted.' }),
          })
          .meta({ description: "The deletion's details." }),
        z
          .object({
            parent: StoreCartSchema.meta({
              description: 'The cart that the item belonged to.',
            }).exactOptional(),
          })
          .meta({ description: "The deletion's details." }),
      )
      .meta({ description: "The deletion's details." }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      promo_codes: z
        .array(z.string().meta({ description: 'A promotion code.' }))
        .meta({ description: 'Promotion codes to add to the cart.' }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      promo_codes: z
        .array(z.string().meta({ description: 'A promotion code to remove from the cart.' }))
        .meta({ description: 'The promotion code to remove from the cart.' }),
    }),
  )
  .output(z.object({ cart: StoreCartSchema }).meta({ description: "The cart's details." }))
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      amount: z.number().meta({ description: 'The amount of store credits to add to the cart.' }),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      title: z
        .union([
          z.string().meta({ description: "Filter by a collection's title." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A title.' })),
            )
            .meta({ description: 'Filter by collection titles.' }),
        ])
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the collection's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the collection's update date." })
        .exactOptional(),
      handle: z
        .union([
          z.string().meta({ description: "Filter by a collection's handle." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A handle.' })),
            )
            .meta({ description: 'Filter by collection handles.' }),
        ])
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Search term to filter the collection's searchable properties." })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a collection's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "The collection's ID." })),
            )
            .meta({ description: 'Filter by collection IDs.' }),
        ])
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      external_id: z
        .union([
          z.string().meta({ description: "Filter by a collection's external id." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A collection's external id." })),
            )
            .meta({ description: 'Filter by collection external ids.' }),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z.number().meta({ description: 'The maximum number of items returned.' }),
          offset: z
            .number()
            .meta({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
          count: z.number().meta({ description: 'The total number of items.' }),
        })
        .meta({ description: 'The paginated list of collections.' }),
      z
        .object({
          collections: z
            .array(StoreCollectionSchema)
            .meta({ description: "The collection's collections." }),
        })
        .meta({ description: 'The paginated list of collections.' }),
    ),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Search term to filter the currency's searchable properties." })
        .exactOptional(),
      code: z
        .union([
          z.string().meta({ description: 'Filter by a currency code.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A currency code.' })),
            )
            .meta({ description: 'Filter by currency codes.' }),
        ])
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      code: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      email: z.email().meta({ description: "The customer's email." }).exactOptional(),
      company_name: z
        .string()
        .meta({ description: "The customer's company name." })
        .exactOptional(),
      first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
      last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
      phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
      metadata: z
        .object({})
        .meta({
          description: "The customer's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      company_name: z
        .string()
        .meta({ description: "The customer's company name." })
        .exactOptional(),
      first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
      last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
      phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
      metadata: z
        .object({})
        .meta({
          description: "The customer's metadata, can hold custom key-value pairs.",
          externalDocs: {
            url: 'https://docs.medusajs.com/api/store#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        })
        .exactOptional(),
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
    z.object({
      city: z
        .union([
          z.string().meta({ description: 'Filter by a city.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A city.' })),
            )
            .meta({ description: 'Filter by cities.' }),
        ])
        .exactOptional(),
      postal_code: z
        .union([
          z.string().meta({ description: 'Filter by a postal code.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A postal code.' })),
            )
            .meta({ description: 'Filter by postal codes.' }),
        ])
        .exactOptional(),
      country_code: z
        .union([
          z.string().meta({ description: 'Filter by a country code.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A country code.' })),
            )
            .meta({ description: 'Filter by country codes.' }),
        ])
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Search term to filter the address's searchable properties." })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: "The customer's with deleted." })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
      last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
      phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
      company: z.string().meta({ description: "The address's company." }).exactOptional(),
      address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
      address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
      city: z.string().meta({ description: "The address's city." }).exactOptional(),
      country_code: z.string().meta({ description: "The address's country code." }).exactOptional(),
      province: z
        .string()
        .meta({
          description: "The address's ISO 3166-2 province code. Must be lower-case.",
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        })
        .exactOptional(),
      postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
      address_name: z.string().meta({ description: "The address's name." }).exactOptional(),
      is_default_shipping: z
        .boolean()
        .meta({
          description: 'Whether the address is used by default for shipping during checkout.',
        })
        .exactOptional(),
      is_default_billing: z
        .boolean()
        .meta({
          description: 'Whether the address is used by default for billing during checkout.',
        })
        .exactOptional(),
      metadata: z.object({}).meta({ description: 'Holds custom key-value pairs.' }).exactOptional(),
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
    z.object({
      address_id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      address_id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      first_name: z.string().meta({ description: "The customer's first name." }).exactOptional(),
      last_name: z.string().meta({ description: "The customer's last name." }).exactOptional(),
      phone: z.string().meta({ description: "The customer's phone." }).exactOptional(),
      company: z.string().meta({ description: "The address's company." }).exactOptional(),
      address_1: z.string().meta({ description: "The address's first line." }).exactOptional(),
      address_2: z.string().meta({ description: "The address's second line." }).exactOptional(),
      city: z.string().meta({ description: "The address's city." }).exactOptional(),
      country_code: z.string().meta({ description: "The address's country code." }).exactOptional(),
      province: z
        .string()
        .meta({
          description: "The address's ISO 3166-2 province code. Must be lower-case.",
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        })
        .exactOptional(),
      postal_code: z.string().meta({ description: "The address's postal code." }).exactOptional(),
      address_name: z.string().meta({ description: "The address's name." }).exactOptional(),
      is_default_shipping: z
        .boolean()
        .meta({
          description: 'Whether the address is used by default for shipping during checkout.',
        })
        .exactOptional(),
      is_default_billing: z
        .boolean()
        .meta({
          description: 'Whether the address is used by default for billing during checkout.',
        })
        .exactOptional(),
      metadata: z.object({}).meta({ description: 'Holds custom key-value pairs.' }).exactOptional(),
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
    z.object({
      address_id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z
          .object({
            id: z.string().meta({ description: "The address's ID." }),
            object: z
              .string()
              .default('address')
              .meta({ description: 'The name of the deleted object.' }),
            deleted: z.boolean().meta({ description: 'Whether the address was deleted.' }),
          })
          .meta({ description: "The deletion's details." }),
        z
          .object({
            parent: StoreCustomerSchema.meta({
              description: 'The details of the customer the address belongs to.',
            }).exactOptional(),
          })
          .meta({ description: "The deletion's details." }),
      )
      .meta({ description: "The deletion's details." }),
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
    z.object({
      idOrCode: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: 'Filter by an order ID.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'An order ID.' })),
            )
            .meta({ description: 'Filter by order IDs.' }),
        ])
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({ description: "The order's $and." })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({ description: "The order's $or." })
        .exactOptional(),
      status: z
        .union([
          z
            .enum(['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'])
            .meta({ description: "The order's status." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum([
                    'canceled',
                    'requires_action',
                    'pending',
                    'completed',
                    'draft',
                    'archived',
                  ])
                  .meta({ description: "The status's details." }),
              ),
            )
            .meta({ description: "The order's status." }),
        ])
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z.number().meta({ description: 'The maximum number of items returned.' }),
          offset: z
            .number()
            .meta({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
          count: z.number().meta({ description: 'The total number of items.' }),
        })
        .meta({ description: 'The paginated list of orders.' }),
      z
        .object({ orders: z.array(StoreOrderSchema).meta({ description: "The order's orders." }) })
        .meta({ description: 'The paginated list of orders.' }),
    ),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      token: z
        .string()
        .meta({
          description: "The order transfer's token issued when the transfer was requested.",
        }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      token: z
        .string()
        .meta({
          description: "The order transfer's token issued when the transfer was requested.",
        }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The transfer's description, which can be shown to the other customer receiving the request.",
        })
        .exactOptional(),
      update_order_email: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      cart_id: z
        .string()
        .meta({ description: 'The ID of the cart this payment collection is for.' }),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      provider_id: z
        .string()
        .meta({
          description: 'The ID of the payment provider the customer chose.',
          examples: ['pp_stripe_stripe'],
        }),
      data: z
        .object({})
        .meta({
          description: 'Any data necessary for the payment provider to process the payment.',
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
            description: "Learn more about the payment session's data property",
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      session_id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      client_data: z
        .object({})
        .meta({
          description:
            "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
        }),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      region_id: z.string().meta({ description: 'Filter by a region ID.' }),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z.number().meta({ description: 'The maximum number of items returned.' }),
          offset: z
            .number()
            .meta({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
          count: z.number().meta({ description: 'The total number of items.' }),
        })
        .meta({ description: 'The list of payment providers.' }),
      z
        .object({
          payment_providers: z
            .array(StorePaymentProviderSchema)
            .meta({ description: 'The list of payment providers.' }),
        })
        .meta({ description: 'The list of payment providers.' }),
    ),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Search term to filter the product category's properties." })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a product category's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product category ID.' })),
            )
            .meta({ description: 'Filter by product category IDs.' }),
        ])
        .exactOptional(),
      description: z
        .union([
          z
            .string()
            .meta({
              description:
                'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
            }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A description.' })),
            )
            .meta({
              description:
                'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
            }),
        ])
        .exactOptional(),
      handle: z
        .union([
          z.string().meta({ description: "Filter by a category's handle." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A handle.' })),
            )
            .meta({ description: 'Filter by category handles.' }),
        ])
        .exactOptional(),
      parent_category_id: z
        .union([
          z
            .string()
            .meta({ description: 'The ID of a category to retrieve its child categories.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product category's ID." })),
            )
            .meta({ description: 'The ID of categories to retrieve their child categories.' }),
        ])
        .exactOptional(),
      include_ancestors_tree: z
        .stringbool()
        .meta({
          description:
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
        })
        .exactOptional(),
      include_descendants_tree: z
        .stringbool()
        .meta({
          description:
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
        })
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the category's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the category's update date." })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({ description: "The product category's $or." })
        .exactOptional(),
      name: z
        .union([
          z.string().meta({ description: 'Filter by a product category name.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product category name.' })),
            )
            .meta({ description: 'Filter by product category names.' }),
        ])
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      external_id: z
        .union([
          z.string().meta({ description: "Filter by a product category's external id." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product category's external id." })),
            )
            .meta({ description: 'Filter by product category external ids.' }),
        ])
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      include_ancestors_tree: z
        .stringbool()
        .meta({
          description:
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
        })
        .exactOptional(),
      include_descendants_tree: z
        .stringbool()
        .meta({
          description:
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "A search term to filter the product option's searchable fields." })
        .exactOptional(),
      title: z
        .union([
          z.string().meta({ description: "Filter by the product option's title." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product option title.' })),
            )
            .meta({ description: 'Filter by multiple product option titles.' }),
        ])
        .exactOptional(),
      is_exclusive: z
        .stringbool()
        .meta({
          description: 'Filter by whether the product option is exclusive to a product or global.',
        })
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                )
                .meta({ description: 'Filter by an exact match.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values in this array.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z
                .string()
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                  ),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              ),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by a product option's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                )
                .meta({ description: 'Filter by an exact match.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values in this array.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z
                .string()
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                  ),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              ),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by a product option's update date." })
        .exactOptional(),
      deleted_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                )
                .meta({ description: 'Filter by an exact match.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values in this array.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z
                .string()
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                  ),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              ),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by a product option's deletion date." })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: "The product option's with deleted." })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a product option's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "The product option's ID." })),
            )
            .meta({ description: 'Filter by product option IDs.' }),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z.number().meta({ description: 'The maximum number of items returned.' }),
          offset: z
            .number()
            .meta({ description: 'The number of items skipped before the returned items.' }),
          count: z.number().meta({ description: 'The total number of items.' }),
          estimate_count: z
            .number()
            .meta({
              description:
                'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
            })
            .exactOptional(),
        })
        .meta({ description: 'This list of product options.' }),
      z
        .object({
          product_options: z
            .array(StoreProductOptionSchema)
            .meta({ description: 'The list of product options.' }),
        })
        .meta({ description: 'This list of product options.' }),
    ),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Query to search product tag's searchable fields." })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a product tag's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product tag's ID." })),
            )
            .meta({ description: 'Filter by product tag IDs.' }),
        ])
        .exactOptional(),
      value: z
        .union([
          z.string().meta({ description: "Filter by a product tag's value." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product tag's value." })),
            )
            .meta({ description: 'Filter by product tag values.' }),
        ])
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the tag's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the tag's update date." })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      external_id: z
        .union([
          z.string().meta({ description: "Filter by a product tag's external ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product tag's external ID." })),
            )
            .meta({ description: 'Filter by product tag external IDs.' }),
        ])
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Query to search the product type's searchable fields." })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a product type's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product type's ID." })),
            )
            .meta({ description: 'Filter by product type IDs.' }),
        ])
        .exactOptional(),
      value: z
        .union([
          z.string().meta({ description: "Filter by a product type's value." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product type's value." })),
            )
            .meta({ description: 'Filter by product type values.' }),
        ])
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the type's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the type's update date." })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      external_id: z
        .union([
          z.string().meta({ description: "Filter by a product type's external ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product type's external ID." })),
            )
            .meta({ description: 'Filter by product type external IDs.' }),
        ])
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      sku: z
        .union([
          z.string().meta({ description: "Filter by a product variant's sku." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "The product variant's sku." })),
            )
            .meta({ description: 'Filter by product variant skus.' }),
        ])
        .exactOptional(),
      manage_inventory: z
        .stringbool()
        .meta({
          description: 'Filter by whether Medusa manages inventory for the product variant.',
        })
        .exactOptional(),
      allow_backorder: z
        .stringbool()
        .meta({ description: 'Filter by whether backorders are allowed for the product variant.' })
        .exactOptional(),
      product_id: z
        .union([
          z.string().meta({ description: 'Filter by a product ID to retrieve its variants.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "The product's ID." })),
            )
            .meta({ description: 'Filter by product IDs to retrieve their variants.' }),
        ])
        .exactOptional(),
      q: z
        .string()
        .meta({ description: 'Query to search variants by their searchable fields.' })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a product variant's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "The product variant's ID." })),
            )
            .meta({ description: 'Filter by product variant IDs.' }),
        ])
        .exactOptional(),
      options: z
        .object({
          value: z.string().meta({ description: "The option's value." }).exactOptional(),
          option_id: z.string().meta({ description: "The option's ID." }).exactOptional(),
        })
        .meta({ description: "Apply filters on the product variant's options." })
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by exact value.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'Filter by exact value.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by not equal to the given value.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter by values included in the given array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter by values not included in the given array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by not equal to the given value.' }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({ description: 'Filter by values greater than the given value.' })
            .exactOptional(),
          $gte: z
            .string()
            .meta({ description: 'Filter by values greater than or equal to the given value.' })
            .exactOptional(),
          $lt: z
            .string()
            .meta({ description: 'Filter by values less than the given value.' })
            .exactOptional(),
          $lte: z
            .string()
            .meta({ description: 'Filter by values less than or equal to the given value.' })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Filter to apply on array properties to find overlapping values.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter to apply on array properties to find contained values.' })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter to apply on array properties to find contained values.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({ description: 'Filter by whether a value exists or not.' })
            .exactOptional(),
        })
        .meta({ description: "Filter by the product variant's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by exact value.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'Filter by exact value.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by not equal to the given value.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter by values included in the given array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter by values not included in the given array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by not equal to the given value.' }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({ description: 'Filter by values greater than the given value.' })
            .exactOptional(),
          $gte: z
            .string()
            .meta({ description: 'Filter by values greater than or equal to the given value.' })
            .exactOptional(),
          $lt: z
            .string()
            .meta({ description: 'Filter by values less than the given value.' })
            .exactOptional(),
          $lte: z
            .string()
            .meta({ description: 'Filter by values less than or equal to the given value.' })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Filter to apply on array properties to find overlapping values.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter to apply on array properties to find contained values.' })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter to apply on array properties to find contained values.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({ description: 'Filter by whether a value exists or not.' })
            .exactOptional(),
        })
        .meta({ description: "Filter by the product variant's last update date." })
        .exactOptional(),
      deleted_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by exact value.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({ description: 'Filter by exact value.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by not equal to the given value.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter by values included in the given array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter by values not included in the given array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by not equal to the given value.' }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({ description: 'Filter by values greater than the given value.' })
            .exactOptional(),
          $gte: z
            .string()
            .meta({ description: 'Filter by values greater than or equal to the given value.' })
            .exactOptional(),
          $lt: z
            .string()
            .meta({ description: 'Filter by values less than the given value.' })
            .exactOptional(),
          $lte: z
            .string()
            .meta({ description: 'Filter by values less than or equal to the given value.' })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description: 'Filter to apply on array properties to find overlapping values.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter to apply on array properties to find contained values.' })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Filter to apply on array properties to find contained values.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({ description: 'Filter by whether a value exists or not.' })
            .exactOptional(),
        })
        .meta({ description: "Filter by the product variant's deletion date." })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: "The product variant's with deleted." })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z
            .number()
            .meta({ description: 'The maximum number of items returned in the list.' }),
          offset: z
            .number()
            .meta({ description: 'The number of items skipped before the retrieved list.' }),
          count: z.number().meta({ description: 'The total number of items available.' }),
          estimate_count: z
            .number()
            .meta({
              description:
                'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The pagination details.' }),
      z
        .object({
          variants: z
            .array(StoreProductVariantSchema)
            .meta({ description: 'The list of product variants.' }),
        })
        .meta({ description: 'The list of product variants.' }),
    ),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Search term to filter the product's searchable properties." })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: 'Filter by a product ID.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product ID.' })),
            )
            .meta({ description: 'Filter by product IDs.' }),
        ])
        .exactOptional(),
      title: z
        .union([
          z.string().meta({ description: 'Filter by a title.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A title.' })),
            )
            .meta({ description: 'Filter by titles.' }),
        ])
        .exactOptional(),
      handle: z
        .union([
          z.string().meta({ description: 'Filter by a product handle.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product handle.' })),
            )
            .meta({ description: 'Filter by product handles.' }),
        ])
        .exactOptional(),
      is_giftcard: z
        .stringbool()
        .meta({ description: 'Whether the product is a gift card.' })
        .exactOptional(),
      collection_id: z
        .any()
        .meta({
          description: "Filter by a collection's ID to retrieve the products in it.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
            description: "Storefront guide: Retrieve a collection's products.",
          },
        })
        .exactOptional(),
      tag_id: z
        .union([
          z.string().meta({ description: "Filter by a product tag's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product tag ID.' })),
            )
            .meta({ description: 'Filter by product tag IDs.' }),
        ])
        .exactOptional(),
      type_id: z
        .union([
          z.string().meta({ description: "Filter by a product type's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A product type ID.' })),
            )
            .meta({ description: 'Filter by product type IDs.' }),
        ])
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the product's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'An exact match.' })),
                )
                .meta({ description: 'Filter by multiple exact matches.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value to match.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The value not to match.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z.string().meta({ description: 'Filter by values not matching this parameter.' }),
              z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by an exact match.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The value to match.' })),
                        )
                        .meta({ description: 'Filter by multiple exact matches.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by values not matching this parameter.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({ description: 'Filter by values in this array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to not match' })),
                    )
                    .meta({ description: 'Filter by values not in this array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z
                        .string()
                        .meta({ description: 'Filter by values not matching this parameter' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string().meta({ description: 'The values to not match.' })),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The value to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'The values to match.' })),
                    )
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'The values to not match.' })),
                )
                .meta({ description: 'Filter by values not matching those in this parameter.' }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The values to match.' })),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by the product's update date." })
        .exactOptional(),
      region_id: z
        .string()
        .meta({
          description:
            "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
            description: "Storefront guide: How to show product variants' prices with taxes.",
          },
        })
        .exactOptional(),
      province: z
        .string()
        .meta({
          description:
            'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        })
        .exactOptional(),
      sales_channel_id: z
        .union([
          z.string().meta({ description: 'The ID of a sales channel to retrieve products in it.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A sales channel's ID." })),
            )
            .meta({ description: 'The IDs of sales channels to retrieve products in them.' }),
        ])
        .exactOptional(),
      category_id: z
        .union([
          z
            .string()
            .meta({ description: 'The ID of a product category to retrieve products in it.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A product category's ID." })),
            )
            .meta({ description: 'The ID of product categories to retrieve products in them.' }),
        ])
        .exactOptional(),
      variants: z
        .intersection(
          z
            .object({
              sku: z
                .union([
                  z.string().meta({ description: "The variant's SKU." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: 'A variant SKU.' })),
                    )
                    .meta({ description: "The variant's SKUs." }),
                ])
                .exactOptional(),
              manage_inventory: z
                .stringbool()
                .meta({ description: "Filter by whether Medusa manages the variant's inventory." })
                .exactOptional(),
              allow_backorder: z
                .stringbool()
                .meta({ description: 'Filter by whether backorders are allowed for the variant.' })
                .exactOptional(),
              product_id: z
                .union([
                  z.string().meta({ description: "Filter by the variant's product ID." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: "A variant's product ID." })),
                    )
                    .meta({ description: "Filter by the variant's product IDs." }),
                ])
                .exactOptional(),
              q: z
                .string()
                .meta({ description: "Search term to filter the variant's searchable properties." })
                .exactOptional(),
              id: z
                .union([
                  z.string().meta({ description: "Filter by the variant's ID." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: "A variant's ID." })),
                    )
                    .meta({ description: "Filter by the variant's IDs." }),
                ])
                .exactOptional(),
              options: z
                .object({
                  value: z
                    .string()
                    .meta({ description: "Filter by the option's value." })
                    .exactOptional(),
                  option_id: z
                    .string()
                    .meta({ description: "Filter by the option's option ID." })
                    .exactOptional(),
                })
                .meta({ description: "Filter by the variant's options." })
                .exactOptional(),
              created_at: z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by exact value.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({ description: 'Filter by exact value.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by not equal to the given value.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Filter by values included in the given array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Filter by values not included in the given array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z.string().meta({ description: 'Filter by not equal to the given value.' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({ description: 'Filter by values greater than the given value.' })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description: 'Filter by values greater than or equal to the given value.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({ description: 'Filter by values less than the given value.' })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description: 'Filter by values less than or equal to the given value.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Filter to apply on array properties to find overlapping values.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description: 'Filter to apply on array properties to find contained values.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description: 'Filter to apply on array properties to find contained values.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({ description: 'Filter by whether a value exists or not.' })
                    .exactOptional(),
                })
                .meta({ description: "The variant's created at." })
                .exactOptional(),
              updated_at: z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by exact value.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({ description: 'Filter by exact value.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by not equal to the given value.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Filter by values included in the given array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Filter by values not included in the given array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z.string().meta({ description: 'Filter by not equal to the given value.' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({ description: 'Filter by values greater than the given value.' })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description: 'Filter by values greater than or equal to the given value.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({ description: 'Filter by values less than the given value.' })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description: 'Filter by values less than or equal to the given value.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Filter to apply on array properties to find overlapping values.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description: 'Filter to apply on array properties to find contained values.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description: 'Filter to apply on array properties to find contained values.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({ description: 'Filter by whether a value exists or not.' })
                    .exactOptional(),
                })
                .meta({ description: "The variant's updated at." })
                .exactOptional(),
              deleted_at: z
                .object({
                  $and: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $or: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.object({})),
                    )
                    .meta({
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    })
                    .exactOptional(),
                  $eq: z
                    .union([
                      z.string().meta({ description: 'Filter by exact value.' }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({ description: 'Filter by exact value.' }),
                    ])
                    .exactOptional(),
                  $ne: z
                    .string()
                    .meta({ description: 'Filter by not equal to the given value.' })
                    .exactOptional(),
                  $in: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Filter by values included in the given array.' })
                    .exactOptional(),
                  $nin: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({ description: 'Filter by values not included in the given array.' })
                    .exactOptional(),
                  $not: z
                    .union([
                      z.string().meta({ description: 'Filter by not equal to the given value.' }),
                      z
                        .object({})
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ])
                    .exactOptional(),
                  $gt: z
                    .string()
                    .meta({ description: 'Filter by values greater than the given value.' })
                    .exactOptional(),
                  $gte: z
                    .string()
                    .meta({
                      description: 'Filter by values greater than or equal to the given value.',
                    })
                    .exactOptional(),
                  $lt: z
                    .string()
                    .meta({ description: 'Filter by values less than the given value.' })
                    .exactOptional(),
                  $lte: z
                    .string()
                    .meta({
                      description: 'Filter by values less than or equal to the given value.',
                    })
                    .exactOptional(),
                  $like: z
                    .string()
                    .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                    .exactOptional(),
                  $re: z
                    .string()
                    .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                    .exactOptional(),
                  $ilike: z
                    .string()
                    .meta({
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    })
                    .exactOptional(),
                  $fulltext: z
                    .string()
                    .meta({ description: 'Filter to apply on full-text properties.' })
                    .exactOptional(),
                  $overlap: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Filter to apply on array properties to find overlapping values.',
                    })
                    .exactOptional(),
                  $contains: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description: 'Filter to apply on array properties to find contained values.',
                    })
                    .exactOptional(),
                  $contained: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description: 'Filter to apply on array properties to find contained values.',
                    })
                    .exactOptional(),
                  $exists: z
                    .stringbool()
                    .meta({ description: 'Filter by whether a value exists or not.' })
                    .exactOptional(),
                })
                .meta({ description: "The variant's deleted at." })
                .exactOptional(),
              limit: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({
                  description: 'Limit the number of items returned in the list.',
                  externalDocs: { url: '#pagination' },
                })
                .exactOptional(),
              offset: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({
                  description: 'The number of items to skip when retrieving a list.',
                  externalDocs: { url: '#pagination' },
                })
                .exactOptional(),
              order: z
                .string()
                .meta({
                  description:
                    'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                  externalDocs: { url: '#pagination' },
                })
                .exactOptional(),
              with_deleted: z
                .stringbool()
                .meta({ description: "The variant's with deleted." })
                .exactOptional(),
              fields: z
                .string()
                .meta({
                  description:
                    'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                  externalDocs: { url: '#select-fields-and-relations' },
                })
                .exactOptional(),
              $and: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.object({})),
                )
                .meta({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                })
                .exactOptional(),
              $or: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.object({})),
                )
                .meta({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                })
                .exactOptional(),
            })
            .meta({ description: "The product's variants." }),
          z
            .object({
              sku: z
                .union([
                  z.string().meta({ description: "Filter by the variant's sku." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: "A variant's sku." })),
                    )
                    .meta({ description: "Filter by the variant's skus." }),
                ])
                .exactOptional(),
              ean: z
                .union([
                  z.string().meta({ description: "Filter by the variant's ean." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: "A variant's ean." })),
                    )
                    .meta({ description: "Filter by the variant's eans." }),
                ])
                .exactOptional(),
              upc: z
                .union([
                  z.string().meta({ description: "Filter by the variant's upc." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: "A variant's upc." })),
                    )
                    .meta({ description: "Filter by the variant's upcs." }),
                ])
                .exactOptional(),
              barcode: z
                .union([
                  z.string().meta({ description: "Filter by the variant's barcode." }),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().meta({ description: "A variant's barcode." })),
                    )
                    .meta({ description: "Filter by the variant's barcodes." }),
                ])
                .exactOptional(),
            })
            .meta({ description: 'Filter the products by their variants.' }),
        )
        .exactOptional(),
      country_code: z.string().meta({ description: "The product's country code." }).exactOptional(),
      cart_id: z.string().meta({ description: "The product's cart id." }).exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      external_id: z
        .union([
          z.string().meta({ description: "Filter by a product's external ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The external ID.' })),
            )
            .meta({ description: 'Filter by external IDs.' }),
        ])
        .exactOptional(),
      option_value_id: z
        .union([
          z
            .string()
            .meta({
              description:
                'Filter by a product option value ID to retrieve products that have variants with that option value.',
            }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The product option value ID.' })),
            )
            .meta({
              description:
                'Filter by product option value IDs to retrieve products that have variants with those option values.',
            }),
        ])
        .exactOptional(),
      option_id: z
        .union([
          z
            .string()
            .meta({
              description:
                'Filter by a product option ID to retrieve products that have variants with that option.',
            }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'The product option ID.' })),
            )
            .meta({
              description:
                'Filter by product option IDs to retrieve products that have variants with those options.',
            }),
        ])
        .exactOptional(),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      region_id: z
        .string()
        .meta({
          description:
            "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
            description: "Storefront guide: How to show product variants' prices with taxes.",
          },
        })
        .exactOptional(),
      country_code: z
        .string()
        .meta({
          description:
            "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
        })
        .exactOptional(),
      province: z
        .string()
        .meta({
          description:
            'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
          examples: ['us-ca'],
          externalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        })
        .exactOptional(),
      cart_id: z
        .string()
        .meta({
          description:
            "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      q: z
        .string()
        .meta({ description: "Search term to filter the region's searchable properties." })
        .exactOptional(),
      id: z
        .union([
          z.string().meta({ description: "Filter by a region's ID." }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A region's ID." })),
            )
            .meta({ description: 'Filter by region IDs.' }),
        ])
        .exactOptional(),
      name: z
        .union([
          z.string().meta({ description: 'Filter by a region name.' }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: "A region's name." })),
            )
            .meta({ description: 'Filter by region names.' }),
        ])
        .exactOptional(),
      currency_code: z
        .union([
          z
            .string()
            .meta({
              description: 'Filter by a currency code to retrieve regions that use that code.',
            }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'A currency code.' })),
            )
            .meta({
              description:
                'Filter by currency codes to retrieve regions that use one of these codes.',
            }),
        ])
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z.number().meta({ description: 'The maximum number of items returned.' }),
          offset: z
            .number()
            .meta({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
          count: z.number().meta({ description: 'The total number of items.' }),
        })
        .meta({ description: 'The paginated list of regions.' }),
      z
        .object({
          regions: z.array(StoreRegionSchema).meta({ description: 'The list of regions.' }),
        })
        .meta({ description: 'The paginated list of regions.' }),
    ),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ region: StoreRegionSchema }).meta({ description: "The region's details." }))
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z
        .object({
          limit: z.number().meta({ description: 'The maximum number of items returned.' }),
          offset: z
            .number()
            .meta({
              description: 'The number of items skipped before retrieving the returned items.',
            }),
          count: z.number().meta({ description: 'The total number of items.' }),
        })
        .meta({ description: 'The paginated list of return reasons.' }),
      z
        .object({
          return_reasons: z
            .array(StoreReturnReasonSchema)
            .meta({ description: 'The list of return reasons.' }),
        })
        .meta({ description: 'The paginated list of return reasons.' }),
    ),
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
    z.object({
      id: z.string(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      order_id: z.string().meta({ description: 'The ID of the order this return is created for.' }),
      items: z.array(StoreCreateReturnItemSchema).meta({ description: "The return's items." }),
      return_shipping: StoreCreateReturnShippingSchema,
      note: z
        .string()
        .meta({ description: 'A note with more details about the return.' })
        .exactOptional(),
      receive_now: z
        .boolean()
        .meta({ description: 'Whether to mark the return as received.' })
        .exactOptional(),
      location_id: z
        .string()
        .meta({ description: 'The ID of the location that items are returned to.' })
        .exactOptional(),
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
    z.object({
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        results: z
          .array(
            z
              .object({
                hits: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({
                            description:
                              "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                          }),
                        score: z
                          .number()
                          .meta({
                            description:
                              "The hit's relevance score. It's only returned when the query enables `include_score`.",
                          })
                          .exactOptional(),
                        document: z
                          .object({})
                          .meta({
                            description:
                              'The retrievable fields the search engine returned for this document.',
                          }),
                        highlights: z
                          .object({})
                          .meta({
                            description:
                              "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'A document matching the query.' }),
                  )
                  .meta({
                    description:
                      "The documents matching the query, ordered by the query's sort or by relevance.",
                  }),
                facets: z
                  .object({})
                  .meta({
                    description: 'The computed facets, keyed by the field they were requested on.',
                  })
                  .exactOptional(),
                metadata: SearchResultMetadataSchema,
                provider_metadata: z
                  .object({})
                  .meta({
                    description:
                      'Extra details the search provider returned, passed through as-is.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The results of one of the posted queries.' }),
          )
          .meta({
            description: 'The results of the posted queries, in the order they were sent in.',
          }),
      })
      .meta({ description: 'The results of the search queries.' }),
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
    z.object({
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        })
        .exactOptional(),
      cart_id: z
        .string()
        .meta({ description: 'The ID of the cart to retrieve its shipping options.' }),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      is_return: z
        .stringbool()
        .meta({ description: 'Whether the shipping option can be used for returns.' })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      cart_id: z
        .string()
        .meta({ description: 'The ID of the cart the shipping option is used in.' }),
      data: z
        .object({})
        .meta({
          description:
            "Custom data that's useful for the fulfillment provider to calculate the price.",
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
          },
        })
        .exactOptional(),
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
    z.object({
      currency_code: z
        .string()
        .meta({
          description: "Filter by the store credit account's currency code.",
          examples: ['usd'],
        })
        .exactOptional(),
      created_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                )
                .meta({ description: 'Filter by an exact match.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values in this array.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z
                .string()
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                  ),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              ),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by a store credit account's creation date." })
        .exactOptional(),
      updated_at: z
        .object({
          $and: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $or: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            })
            .exactOptional(),
          $eq: z
            .union([
              z.string().meta({ description: 'Filter by an exact match.' }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                )
                .meta({ description: 'Filter by an exact match.' }),
            ])
            .exactOptional(),
          $ne: z
            .string()
            .meta({ description: 'Filter by values not equal to this parameter.' })
            .exactOptional(),
          $in: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values in this array.' })),
            )
            .meta({ description: 'Filter by values in this array.' })
            .exactOptional(),
          $nin: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
            )
            .meta({ description: 'Filter by values not in this array.' })
            .exactOptional(),
          $not: z
            .union([
              z
                .string()
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .object({})
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                  ),
                )
                .meta({
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
            ])
            .exactOptional(),
          $gt: z
            .string()
            .meta({
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $gte: z
            .string()
            .meta({
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lt: z
            .string()
            .meta({
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $lte: z
            .string()
            .meta({
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            })
            .exactOptional(),
          $like: z
            .string()
            .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
            .exactOptional(),
          $re: z
            .string()
            .meta({ description: 'Apply a regex filter. Useful for strings only.' })
            .exactOptional(),
          $ilike: z
            .string()
            .meta({
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            })
            .exactOptional(),
          $fulltext: z
            .string()
            .meta({ description: 'Filter to apply on full-text properties.' })
            .exactOptional(),
          $overlap: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that have overlapping values with this parameter.',
            })
            .exactOptional(),
          $contains: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              ),
            )
            .meta({
              description: 'Filter arrays that contain some of the values of this parameter.',
            })
            .exactOptional(),
          $contained: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              ),
            )
            .meta({ description: 'Filter arrays that contain all values of this parameter.' })
            .exactOptional(),
          $exists: z
            .stringbool()
            .meta({
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            })
            .exactOptional(),
        })
        .meta({ description: "Filter by a store credit account's update date." })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'Limit the number of items returned in the list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The number of items to skip when retrieving a list.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      order: z
        .string()
        .meta({
          description:
            'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          externalDocs: { url: '#pagination' },
        })
        .exactOptional(),
      fields: z
        .string()
        .meta({
          description:
            'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
          externalDocs: { url: '#select-fields-and-relations' },
        })
        .exactOptional(),
      $and: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      $or: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.object({})),
        )
        .meta({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        })
        .exactOptional(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      with_deleted: z
        .stringbool()
        .meta({ description: 'Whether to include deleted records in the result.' })
        .exactOptional(),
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
    z.object({
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
      code: z.string().meta({ description: "The store credit account's code." }),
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
    z.object({
      id: z.string(),
      locale: z
        .string()
        .meta({
          examples: ['en-US'],
          externalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
            description: 'Learn more in the Serve Translations in Storefront guide.',
          },
        })
        .exactOptional(),
    }),
  )
  .output(StoreStoreCreditAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
