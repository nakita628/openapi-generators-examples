import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        body: z
          .intersection(
            StoreCreateCartSchema,
            z
              .object({
                additional_data: z
                  .object({})
                  .meta({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The cart's details." }),
          )
          .meta({ description: "The cart's details." }),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCartsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsId: t.procedure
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
        body: z
          .intersection(
            UpdateCartDataSchema,
            z
              .object({
                additional_data: z
                  .object({})
                  .meta({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The properties to update in the cart item.' }),
          )
          .meta({ description: 'The properties to update in the cart item.' }),
      }),
    )
    .output(
      z.object({ cart: StoreCartSchema }).meta({ description: "The updated cart's details." }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdComplete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdCustomer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdGiftCards: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdGiftCards: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItems: t.procedure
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
        body: z
          .intersection(
            z
              .object({
                variant_id: z
                  .string()
                  .meta({ description: 'The ID of the product variant to add as a line item.' }),
                quantity: z.number().meta({ description: "The item's quantity." }),
                metadata: z
                  .object({})
                  .meta({ description: "The item's metadata, can hold custom key-value pairs." })
                  .exactOptional(),
              })
              .meta({ description: 'The details of the line item to add.' }),
            z
              .object({
                additional_data: z
                  .object({})
                  .meta({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The details of the line item to add.' }),
          )
          .meta({ description: 'The details of the line item to add.' }),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItemsLineId: t.procedure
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
        body: z
          .intersection(
            z
              .object({
                quantity: z.number().meta({ description: "The item's quantity." }),
                metadata: z
                  .object({})
                  .meta({ description: "The item's metadata, can hold custom key-value pairs." })
                  .exactOptional(),
              })
              .meta({ description: 'The details to update in the line item.' }),
            z
              .object({
                additional_data: z
                  .object({})
                  .meta({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The details to update in the line item.' }),
          )
          .meta({ description: 'The details to update in the line item.' }),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdLineItemsLineId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdPromotions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdPromotions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdShippingMethods: t.procedure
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
        body: z
          .xor([
            z.intersection(
              StoreAddCartShippingMethodsBaseSchema,
              z
                .object({
                  additional_data: z
                    .object({})
                    .meta({
                      description:
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    })
                    .exactOptional(),
                })
                .meta({ description: "The shipping method's details." }),
            ),
            z.intersection(
              z
                .array(StoreAddCartShippingMethodsBaseSchema)
                .meta({ description: 'An array of shipping methods to add to the cart.' }),
              z
                .object({
                  additional_data: z
                    .object({})
                    .meta({
                      description:
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    })
                    .exactOptional(),
                })
                .meta({ description: "The shipping method's details." }),
            ),
          ])
          .meta({ description: "The shipping method's details." }),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdStoreCredits: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdTaxes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollections: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .xor([
            z.string().meta({ description: "Filter by a collection's title." }),
            z
              .array(z.string().meta({ description: 'A title.' }))
              .meta({ description: 'Filter by collection titles.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the collection's update date." })
          .exactOptional(),
        handle: z
          .xor([
            z.string().meta({ description: "Filter by a collection's handle." }),
            z
              .array(z.string().meta({ description: 'A handle.' }))
              .meta({ description: 'Filter by collection handles.' }),
          ])
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the collection's searchable properties." })
          .exactOptional(),
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        with_deleted: z
          .boolean()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        id: z
          .xor([
            z.string().meta({ description: "Filter by a collection's ID." }),
            z
              .array(z.string().meta({ description: "The collection's ID." }))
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
          .xor([
            z.string().meta({ description: "Filter by a collection's external id." }),
            z
              .array(z.string().meta({ description: "A collection's external id." }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollectionsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrencies: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .xor([
            z.string().meta({ description: 'Filter by a currency code.' }),
            z
              .array(z.string().meta({ description: 'A currency code.' }))
              .meta({ description: 'Filter by currency codes.' }),
          ])
          .exactOptional(),
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        with_deleted: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrenciesCode: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMe: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMe: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddresses: t.procedure
    .input(
      z.object({
        city: z
          .xor([
            z.string().meta({ description: 'Filter by a city.' }),
            z
              .array(z.string().meta({ description: 'A city.' }))
              .meta({ description: 'Filter by cities.' }),
          ])
          .exactOptional(),
        postal_code: z
          .xor([
            z.string().meta({ description: 'Filter by a postal code.' }),
            z
              .array(z.string().meta({ description: 'A postal code.' }))
              .meta({ description: 'Filter by postal codes.' }),
          ])
          .exactOptional(),
        country_code: z
          .xor([
            z.string().meta({ description: 'Filter by a country code.' }),
            z
              .array(z.string().meta({ description: 'A country code.' }))
              .meta({ description: 'Filter by country codes.' }),
          ])
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the address's searchable properties." })
          .exactOptional(),
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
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
          .number()
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .number()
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
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddresses: t.procedure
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
        country_code: z
          .string()
          .meta({ description: "The address's country code." })
          .exactOptional(),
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
        metadata: z
          .object({})
          .meta({ description: 'Holds custom key-value pairs.' })
          .exactOptional(),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddressesAddressId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddressesAddressId: t.procedure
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
        country_code: z
          .string()
          .meta({ description: "The address's country code." })
          .exactOptional(),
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
        metadata: z
          .object({})
          .meta({ description: 'Holds custom key-value pairs.' })
          .exactOptional(),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCustomersMeAddressesAddressId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreGiftCardsIdOrCode: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreLocales: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrders: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .xor([
            z.string().meta({ description: 'Filter by an order ID.' }),
            z
              .array(z.string().meta({ description: 'An order ID.' }))
              .meta({ description: 'Filter by order IDs.' }),
          ])
          .exactOptional(),
        $and: z.array(z.object({})).meta({ description: "The order's $and." }).exactOptional(),
        $or: z.array(z.object({})).meta({ description: "The order's $or." }).exactOptional(),
        status: z
          .xor([
            z
              .enum(['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'])
              .meta({ description: "The order's status." }),
            z
              .array(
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
              )
              .meta({ description: "The order's status." }),
          ])
          .exactOptional(),
        with_deleted: z
          .boolean()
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
          .object({
            orders: z.array(StoreOrderSchema).meta({ description: "The order's orders." }),
          })
          .meta({ description: 'The paginated list of orders.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrdersId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferDecline: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferRequest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessionsSessionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorePaymentProviders: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategories: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .xor([
            z.string().meta({ description: "Filter by a product category's ID." }),
            z
              .array(z.string().meta({ description: 'A product category ID.' }))
              .meta({ description: 'Filter by product category IDs.' }),
          ])
          .exactOptional(),
        description: z
          .xor([
            z
              .string()
              .meta({
                description:
                  'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              }),
            z
              .array(z.string().meta({ description: 'A description.' }))
              .meta({
                description:
                  'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              }),
          ])
          .exactOptional(),
        handle: z
          .xor([
            z.string().meta({ description: "Filter by a category's handle." }),
            z
              .array(z.string().meta({ description: 'A handle.' }))
              .meta({ description: 'Filter by category handles.' }),
          ])
          .exactOptional(),
        parent_category_id: z
          .xor([
            z
              .string()
              .meta({ description: 'The ID of a category to retrieve its child categories.' }),
            z
              .array(z.string().meta({ description: "A product category's ID." }))
              .meta({ description: 'The ID of categories to retrieve their child categories.' }),
          ])
          .exactOptional(),
        include_ancestors_tree: z
          .boolean()
          .meta({
            description:
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          })
          .exactOptional(),
        include_descendants_tree: z
          .boolean()
          .meta({
            description:
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          })
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the category's update date." })
          .exactOptional(),
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({ description: "The product category's $or." })
          .exactOptional(),
        name: z
          .xor([
            z.string().meta({ description: 'Filter by a product category name.' }),
            z
              .array(z.string().meta({ description: 'A product category name.' }))
              .meta({ description: 'Filter by product category names.' }),
          ])
          .exactOptional(),
        with_deleted: z
          .boolean()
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
          .xor([
            z.string().meta({ description: "Filter by a product category's external id." }),
            z
              .array(z.string().meta({ description: "A product category's external id." }))
              .meta({ description: 'Filter by product category external ids.' }),
          ])
          .exactOptional(),
      }),
    )
    .output(StoreProductCategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategoriesId: t.procedure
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
          .boolean()
          .meta({
            description:
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          })
          .exactOptional(),
        include_descendants_tree: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptions: t.procedure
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
          .xor([
            z.string().meta({ description: "Filter by the product option's title." }),
            z
              .array(z.string().meta({ description: 'A product option title.' }))
              .meta({ description: 'Filter by multiple product option titles.' }),
          ])
          .exactOptional(),
        is_exclusive: z
          .boolean()
          .meta({
            description:
              'Filter by whether the product option is exclusive to a product or global.',
          })
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'Filter by an exact match.' }))
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'Filter by values in this array.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'Filter by values not in this array.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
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
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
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
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'Filter by an exact match.' }))
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'Filter by values in this array.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'Filter by values not in this array.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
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
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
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
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'Filter by an exact match.' }))
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'Filter by values in this array.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'Filter by values not in this array.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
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
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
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
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a product option's deletion date." })
          .exactOptional(),
        limit: z
          .number()
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .number()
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
          .boolean()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        id: z
          .xor([
            z.string().meta({ description: "Filter by a product option's ID." }),
            z
              .array(z.string().meta({ description: "The product option's ID." }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptionsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTags: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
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
          .xor([
            z.string().meta({ description: "Filter by a product tag's ID." }),
            z
              .array(z.string().meta({ description: "A product tag's ID." }))
              .meta({ description: 'Filter by product tag IDs.' }),
          ])
          .exactOptional(),
        value: z
          .xor([
            z.string().meta({ description: "Filter by a product tag's value." }),
            z
              .array(z.string().meta({ description: "A product tag's value." }))
              .meta({ description: 'Filter by product tag values.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the tag's update date." })
          .exactOptional(),
        with_deleted: z
          .boolean()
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
          .xor([
            z.string().meta({ description: "Filter by a product tag's external ID." }),
            z
              .array(z.string().meta({ description: "A product tag's external ID." }))
              .meta({ description: 'Filter by product tag external IDs.' }),
          ])
          .exactOptional(),
      }),
    )
    .output(StoreProductTagListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTagsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypes: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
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
          .xor([
            z.string().meta({ description: "Filter by a product type's ID." }),
            z
              .array(z.string().meta({ description: "A product type's ID." }))
              .meta({ description: 'Filter by product type IDs.' }),
          ])
          .exactOptional(),
        value: z
          .xor([
            z.string().meta({ description: "Filter by a product type's value." }),
            z
              .array(z.string().meta({ description: "A product type's value." }))
              .meta({ description: 'Filter by product type values.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the type's update date." })
          .exactOptional(),
        with_deleted: z
          .boolean()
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
          .xor([
            z.string().meta({ description: "Filter by a product type's external ID." }),
            z
              .array(z.string().meta({ description: "A product type's external ID." }))
              .meta({ description: 'Filter by product type external IDs.' }),
          ])
          .exactOptional(),
      }),
    )
    .output(StoreProductTypeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypesId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductVariants: t.procedure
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
          .xor([
            z.string().meta({ description: "Filter by a product variant's sku." }),
            z
              .array(z.string().meta({ description: "The product variant's sku." }))
              .meta({ description: 'Filter by product variant skus.' }),
          ])
          .exactOptional(),
        manage_inventory: z
          .boolean()
          .meta({
            description: 'Filter by whether Medusa manages inventory for the product variant.',
          })
          .exactOptional(),
        allow_backorder: z
          .boolean()
          .meta({
            description: 'Filter by whether backorders are allowed for the product variant.',
          })
          .exactOptional(),
        product_id: z
          .xor([
            z.string().meta({ description: 'Filter by a product ID to retrieve its variants.' }),
            z
              .array(z.string().meta({ description: "The product's ID." }))
              .meta({ description: 'Filter by product IDs to retrieve their variants.' }),
          ])
          .exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query to search variants by their searchable fields.' })
          .exactOptional(),
        id: z
          .xor([
            z.string().meta({ description: "Filter by a product variant's ID." }),
            z
              .array(z.string().meta({ description: "The product variant's ID." }))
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by exact value.' }),
                z.array(z.string()).meta({ description: 'Filter by exact value.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by not equal to the given value.' })
              .exactOptional(),
            $in: z
              .array(z.string())
              .meta({ description: 'Filter by values included in the given array.' })
              .exactOptional(),
            $nin: z
              .array(z.string())
              .meta({ description: 'Filter by values not included in the given array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by not equal to the given value.' }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .array(z.string())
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
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find overlapping values.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({ description: 'Filter by whether a value exists or not.' })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product variant's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by exact value.' }),
                z.array(z.string()).meta({ description: 'Filter by exact value.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by not equal to the given value.' })
              .exactOptional(),
            $in: z
              .array(z.string())
              .meta({ description: 'Filter by values included in the given array.' })
              .exactOptional(),
            $nin: z
              .array(z.string())
              .meta({ description: 'Filter by values not included in the given array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by not equal to the given value.' }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .array(z.string())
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
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find overlapping values.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({ description: 'Filter by whether a value exists or not.' })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product variant's last update date." })
          .exactOptional(),
        deleted_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by exact value.' }),
                z.array(z.string()).meta({ description: 'Filter by exact value.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by not equal to the given value.' })
              .exactOptional(),
            $in: z
              .array(z.string())
              .meta({ description: 'Filter by values included in the given array.' })
              .exactOptional(),
            $nin: z
              .array(z.string())
              .meta({ description: 'Filter by values not included in the given array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by not equal to the given value.' }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .array(z.string())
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
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find overlapping values.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string())
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({ description: 'Filter by whether a value exists or not.' })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product variant's deletion date." })
          .exactOptional(),
        limit: z
          .number()
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .number()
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
          .boolean()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProducts: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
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
          .xor([
            z.string().meta({ description: 'Filter by a product ID.' }),
            z
              .array(z.string().meta({ description: 'A product ID.' }))
              .meta({ description: 'Filter by product IDs.' }),
          ])
          .exactOptional(),
        title: z
          .xor([
            z.string().meta({ description: 'Filter by a title.' }),
            z
              .array(z.string().meta({ description: 'A title.' }))
              .meta({ description: 'Filter by titles.' }),
          ])
          .exactOptional(),
        handle: z
          .xor([
            z.string().meta({ description: 'Filter by a product handle.' }),
            z
              .array(z.string().meta({ description: 'A product handle.' }))
              .meta({ description: 'Filter by product handles.' }),
          ])
          .exactOptional(),
        is_giftcard: z
          .boolean()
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
          .xor([
            z.string().meta({ description: "Filter by a product tag's ID." }),
            z
              .array(z.string().meta({ description: 'A product tag ID.' }))
              .meta({ description: 'Filter by product tag IDs.' }),
          ])
          .exactOptional(),
        type_id: z
          .xor([
            z.string().meta({ description: "Filter by a product type's ID." }),
            z
              .array(z.string().meta({ description: 'A product type ID.' }))
              .meta({ description: 'Filter by product type IDs.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'An exact match.' }))
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'The value to match.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'The value not to match.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .array(z.string().meta({ description: 'The value to match.' }))
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string().meta({ description: 'The value to not match' }))
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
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
                          .array(z.string().meta({ description: 'The values to not match.' }))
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
                      .array(z.string().meta({ description: 'The value to match.' }))
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string().meta({ description: 'The values to match.' }))
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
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
                  .array(z.string().meta({ description: 'The values to not match.' }))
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
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(z.string().meta({ description: 'The values to match.' }))
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
          .xor([
            z
              .string()
              .meta({ description: 'The ID of a sales channel to retrieve products in it.' }),
            z
              .array(z.string().meta({ description: "A sales channel's ID." }))
              .meta({ description: 'The IDs of sales channels to retrieve products in them.' }),
          ])
          .exactOptional(),
        category_id: z
          .xor([
            z
              .string()
              .meta({ description: 'The ID of a product category to retrieve products in it.' }),
            z
              .array(z.string().meta({ description: "A product category's ID." }))
              .meta({ description: 'The ID of product categories to retrieve products in them.' }),
          ])
          .exactOptional(),
        variants: z
          .intersection(
            z
              .object({
                sku: z
                  .xor([
                    z.string().meta({ description: "The variant's SKU." }),
                    z
                      .array(z.string().meta({ description: 'A variant SKU.' }))
                      .meta({ description: "The variant's SKUs." }),
                  ])
                  .exactOptional(),
                manage_inventory: z
                  .boolean()
                  .meta({
                    description: "Filter by whether Medusa manages the variant's inventory.",
                  })
                  .exactOptional(),
                allow_backorder: z
                  .boolean()
                  .meta({
                    description: 'Filter by whether backorders are allowed for the variant.',
                  })
                  .exactOptional(),
                product_id: z
                  .xor([
                    z.string().meta({ description: "Filter by the variant's product ID." }),
                    z
                      .array(z.string().meta({ description: "A variant's product ID." }))
                      .meta({ description: "Filter by the variant's product IDs." }),
                  ])
                  .exactOptional(),
                q: z
                  .string()
                  .meta({
                    description: "Search term to filter the variant's searchable properties.",
                  })
                  .exactOptional(),
                id: z
                  .xor([
                    z.string().meta({ description: "Filter by the variant's ID." }),
                    z
                      .array(z.string().meta({ description: "A variant's ID." }))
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
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by exact value.' }),
                        z.array(z.string()).meta({ description: 'Filter by exact value.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by not equal to the given value.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string())
                      .meta({ description: 'Filter by values included in the given array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string())
                      .meta({ description: 'Filter by values not included in the given array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
                        z.string().meta({ description: 'Filter by not equal to the given value.' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .array(z.string())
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
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
                      .meta({ description: 'Filter by whether a value exists or not.' })
                      .exactOptional(),
                  })
                  .meta({ description: "The variant's created at." })
                  .exactOptional(),
                updated_at: z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by exact value.' }),
                        z.array(z.string()).meta({ description: 'Filter by exact value.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by not equal to the given value.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string())
                      .meta({ description: 'Filter by values included in the given array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string())
                      .meta({ description: 'Filter by values not included in the given array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
                        z.string().meta({ description: 'Filter by not equal to the given value.' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .array(z.string())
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
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
                      .meta({ description: 'Filter by whether a value exists or not.' })
                      .exactOptional(),
                  })
                  .meta({ description: "The variant's updated at." })
                  .exactOptional(),
                deleted_at: z
                  .object({
                    $and: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .array(z.object({}))
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .xor([
                        z.string().meta({ description: 'Filter by exact value.' }),
                        z.array(z.string()).meta({ description: 'Filter by exact value.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by not equal to the given value.' })
                      .exactOptional(),
                    $in: z
                      .array(z.string())
                      .meta({ description: 'Filter by values included in the given array.' })
                      .exactOptional(),
                    $nin: z
                      .array(z.string())
                      .meta({ description: 'Filter by values not included in the given array.' })
                      .exactOptional(),
                    $not: z
                      .xor([
                        z.string().meta({ description: 'Filter by not equal to the given value.' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .array(z.string())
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
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      })
                      .exactOptional(),
                    $contains: z
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $contained: z
                      .array(z.string())
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $exists: z
                      .boolean()
                      .meta({ description: 'Filter by whether a value exists or not.' })
                      .exactOptional(),
                  })
                  .meta({ description: "The variant's deleted at." })
                  .exactOptional(),
                limit: z
                  .number()
                  .meta({
                    description: 'Limit the number of items returned in the list.',
                    externalDocs: { url: '#pagination' },
                  })
                  .exactOptional(),
                offset: z
                  .number()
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
                  .boolean()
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
                  .array(z.object({}))
                  .meta({
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  })
                  .exactOptional(),
                $or: z
                  .array(z.object({}))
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
                  .xor([
                    z.string().meta({ description: "Filter by the variant's sku." }),
                    z
                      .array(z.string().meta({ description: "A variant's sku." }))
                      .meta({ description: "Filter by the variant's skus." }),
                  ])
                  .exactOptional(),
                ean: z
                  .xor([
                    z.string().meta({ description: "Filter by the variant's ean." }),
                    z
                      .array(z.string().meta({ description: "A variant's ean." }))
                      .meta({ description: "Filter by the variant's eans." }),
                  ])
                  .exactOptional(),
                upc: z
                  .xor([
                    z.string().meta({ description: "Filter by the variant's upc." }),
                    z
                      .array(z.string().meta({ description: "A variant's upc." }))
                      .meta({ description: "Filter by the variant's upcs." }),
                  ])
                  .exactOptional(),
                barcode: z
                  .xor([
                    z.string().meta({ description: "Filter by the variant's barcode." }),
                    z
                      .array(z.string().meta({ description: "A variant's barcode." }))
                      .meta({ description: "Filter by the variant's barcodes." }),
                  ])
                  .exactOptional(),
              })
              .meta({ description: 'Filter the products by their variants.' }),
          )
          .exactOptional(),
        country_code: z
          .string()
          .meta({ description: "The product's country code." })
          .exactOptional(),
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
          .xor([
            z.string().meta({ description: "Filter by a product's external ID." }),
            z
              .array(z.string().meta({ description: 'The external ID.' }))
              .meta({ description: 'Filter by external IDs.' }),
          ])
          .exactOptional(),
        option_value_id: z
          .xor([
            z
              .string()
              .meta({
                description:
                  'Filter by a product option value ID to retrieve products that have variants with that option value.',
              }),
            z
              .array(z.string().meta({ description: 'The product option value ID.' }))
              .meta({
                description:
                  'Filter by product option value IDs to retrieve products that have variants with those option values.',
              }),
          ])
          .exactOptional(),
        option_id: z
          .xor([
            z
              .string()
              .meta({
                description:
                  'Filter by a product option ID to retrieve products that have variants with that option.',
              }),
            z
              .array(z.string().meta({ description: 'The product option ID.' }))
              .meta({
                description:
                  'Filter by product option IDs to retrieve products that have variants with those options.',
              }),
          ])
          .exactOptional(),
      }),
    )
    .output(StoreProductListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegions: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .xor([
            z.string().meta({ description: "Filter by a region's ID." }),
            z
              .array(z.string().meta({ description: "A region's ID." }))
              .meta({ description: 'Filter by region IDs.' }),
          ])
          .exactOptional(),
        name: z
          .xor([
            z.string().meta({ description: 'Filter by a region name.' }),
            z
              .array(z.string().meta({ description: "A region's name." }))
              .meta({ description: 'Filter by region names.' }),
          ])
          .exactOptional(),
        currency_code: z
          .xor([
            z
              .string()
              .meta({
                description: 'Filter by a currency code to retrieve regions that use that code.',
              }),
            z
              .array(z.string().meta({ description: 'A currency code.' }))
              .meta({
                description:
                  'Filter by currency codes to retrieve regions that use one of these codes.',
              }),
          ])
          .exactOptional(),
        $and: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        with_deleted: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegionsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasons: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasonsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreReturns: t.procedure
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
        order_id: z
          .string()
          .meta({ description: 'The ID of the order this return is created for.' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreSearch: t.procedure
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
        body: z.xor([
          z
            .object({
              queries: z
                .array(
                  z.intersection(
                    z
                      .object({
                        entity: z
                          .string()
                          .meta({
                            description:
                              'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                          }),
                        fields: z
                          .array(z.string().meta({ description: "A field's dotted path." }))
                          .meta({
                            description:
                              'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                          })
                          .exactOptional(),
                        filters: z
                          .intersection(
                            z
                              .object({
                                $and: z
                                  .array(z.object({}))
                                  .meta({
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  })
                                  .exactOptional(),
                                $or: z
                                  .array(z.object({}))
                                  .meta({
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  })
                                  .exactOptional(),
                                $not: z
                                  .intersection(
                                    z
                                      .object({
                                        $and: z
                                          .array(z.object({}))
                                          .meta({
                                            description:
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          })
                                          .exactOptional(),
                                        $or: z
                                          .array(z.object({}))
                                          .meta({
                                            description:
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          })
                                          .exactOptional(),
                                        $not: z
                                          .intersection(
                                            z
                                              .object({
                                                $and: z
                                                  .array(z.object({}))
                                                  .meta({
                                                    description:
                                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                  })
                                                  .exactOptional(),
                                                $or: z
                                                  .array(z.object({}))
                                                  .meta({
                                                    description:
                                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                  })
                                                  .exactOptional(),
                                                $not: z
                                                  .intersection(
                                                    z
                                                      .object({
                                                        $and: z
                                                          .array(z.object({}))
                                                          .meta({
                                                            description:
                                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                          })
                                                          .exactOptional(),
                                                        $or: z
                                                          .array(z.object({}))
                                                          .meta({
                                                            description:
                                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                          })
                                                          .exactOptional(),
                                                        $not: z
                                                          .intersection(
                                                            z
                                                              .object({})
                                                              .meta({
                                                                description:
                                                                  'Filter by values not matching the conditions in this parameter.',
                                                              }),
                                                            z
                                                              .object({})
                                                              .meta({
                                                                description:
                                                                  'Filter by values not matching the conditions in this parameter.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        q: z
                                                          .string()
                                                          .meta({
                                                            description:
                                                              'The free-text query to match the documents against.',
                                                          })
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      }),
                                                    z
                                                      .object({})
                                                      .meta({
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                q: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'The free-text query to match the documents against.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }),
                                            z
                                              .object({})
                                              .meta({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }),
                                          )
                                          .exactOptional(),
                                        q: z
                                          .string()
                                          .meta({
                                            description:
                                              'The free-text query to match the documents against.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      }),
                                    z
                                      .object({})
                                      .meta({
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      }),
                                  )
                                  .exactOptional(),
                                q: z
                                  .string()
                                  .meta({
                                    description:
                                      'The free-text query to match the documents against.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The filters to apply, including the free-text query as `q`.',
                              }),
                            z
                              .object({})
                              .meta({
                                description:
                                  'The filters to apply, including the free-text query as `q`.',
                              }),
                          )
                          .exactOptional(),
                        pagination: SearchPaginationSchema.exactOptional(),
                      })
                      .meta({
                        description:
                          "A single query to run against one of the store's search indexes.",
                      }),
                    z
                      .object({ search_options: SearchOptionsSchema.exactOptional() })
                      .meta({
                        description:
                          'The options changing how the query is matched, scored, and aggregated.',
                      }),
                  ),
                )
                .meta({
                  description: 'The queries to run, in the order their results are returned in.',
                }),
            })
            .meta({
              description: 'A batch of queries to run in one round-trip to the search engine.',
            }),
          z.intersection(
            z
              .object({
                entity: z
                  .string()
                  .meta({
                    description:
                      'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                  }),
                fields: z
                  .array(z.string().meta({ description: "A field's dotted path." }))
                  .meta({
                    description:
                      'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                  })
                  .exactOptional(),
                filters: z
                  .intersection(
                    z
                      .object({
                        $and: z
                          .array(z.object({}))
                          .meta({
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          })
                          .exactOptional(),
                        $or: z
                          .array(z.object({}))
                          .meta({
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          })
                          .exactOptional(),
                        $not: z
                          .intersection(
                            z
                              .object({
                                $and: z
                                  .array(z.object({}))
                                  .meta({
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  })
                                  .exactOptional(),
                                $or: z
                                  .array(z.object({}))
                                  .meta({
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  })
                                  .exactOptional(),
                                $not: z
                                  .intersection(
                                    z
                                      .object({
                                        $and: z
                                          .array(z.object({}))
                                          .meta({
                                            description:
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          })
                                          .exactOptional(),
                                        $or: z
                                          .array(z.object({}))
                                          .meta({
                                            description:
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          })
                                          .exactOptional(),
                                        $not: z
                                          .intersection(
                                            z
                                              .object({
                                                $and: z
                                                  .array(z.object({}))
                                                  .meta({
                                                    description:
                                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                  })
                                                  .exactOptional(),
                                                $or: z
                                                  .array(z.object({}))
                                                  .meta({
                                                    description:
                                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                  })
                                                  .exactOptional(),
                                                $not: z
                                                  .intersection(
                                                    z
                                                      .object({
                                                        $and: z
                                                          .array(z.object({}))
                                                          .meta({
                                                            description:
                                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                          })
                                                          .exactOptional(),
                                                        $or: z
                                                          .array(z.object({}))
                                                          .meta({
                                                            description:
                                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                          })
                                                          .exactOptional(),
                                                        $not: z
                                                          .intersection(
                                                            z
                                                              .object({})
                                                              .meta({
                                                                description:
                                                                  'Filter by values not matching the conditions in this parameter.',
                                                              }),
                                                            z
                                                              .object({})
                                                              .meta({
                                                                description:
                                                                  'Filter by values not matching the conditions in this parameter.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        q: z
                                                          .string()
                                                          .meta({
                                                            description:
                                                              'The free-text query to match the documents against.',
                                                          })
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      }),
                                                    z
                                                      .object({})
                                                      .meta({
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                q: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'The free-text query to match the documents against.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }),
                                            z
                                              .object({})
                                              .meta({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }),
                                          )
                                          .exactOptional(),
                                        q: z
                                          .string()
                                          .meta({
                                            description:
                                              'The free-text query to match the documents against.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      }),
                                    z
                                      .object({})
                                      .meta({
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      }),
                                  )
                                  .exactOptional(),
                                q: z
                                  .string()
                                  .meta({
                                    description:
                                      'The free-text query to match the documents against.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }),
                            z
                              .object({})
                              .meta({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }),
                          )
                          .exactOptional(),
                        q: z
                          .string()
                          .meta({
                            description: 'The free-text query to match the documents against.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'The filters to apply, including the free-text query as `q`.',
                      }),
                    z
                      .object({})
                      .meta({
                        description: 'The filters to apply, including the free-text query as `q`.',
                      }),
                  )
                  .exactOptional(),
                pagination: SearchPaginationSchema.exactOptional(),
              })
              .meta({
                description: "A single query to run against one of the store's search indexes.",
              }),
            z
              .object({ search_options: SearchOptionsSchema.exactOptional() })
              .meta({
                description:
                  'The options changing how the query is matched, scored, and aggregated.',
              }),
          ),
        ]),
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
                      description:
                        'The computed facets, keyed by the field they were requested on.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreShippingOptions: t.procedure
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
          .number()
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .number()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        is_return: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreShippingOptionsIdCalculate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccounts: t.procedure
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'Filter by an exact match.' }))
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'Filter by values in this array.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'Filter by values not in this array.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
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
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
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
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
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
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .array(z.object({}))
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .xor([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .array(z.string().meta({ description: 'Filter by an exact match.' }))
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .array(z.string().meta({ description: 'Filter by values in this array.' }))
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .array(z.string().meta({ description: 'Filter by values not in this array.' }))
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .xor([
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
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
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
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .boolean()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a store credit account's update date." })
          .exactOptional(),
        limit: z
          .number()
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .number()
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
          .array(z.object({}))
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .array(z.object({}))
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
          .boolean()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
      }),
    )
    .output(StoreStoreCreditAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreStoreCreditAccountsClaim: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccountsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
