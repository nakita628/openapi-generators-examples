import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountAdwordsLinkSchema,
  AccountBusinessInformationSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountSchema,
  AccountStatusSchema,
  AccountTaxSchema,
  AccountTaxTaxRuleSchema,
  AccountUserSchema,
  AccountYouTubeChannelLinkSchema,
  AccountsAuthInfoResponseSchema,
  AccountsClaimWebsiteResponseSchema,
  AccountsCustomBatchRequestEntrySchema,
  AccountsCustomBatchResponseSchema,
  AccountsLinkResponseSchema,
  AccountsListResponseSchema,
  AccountstatusesCustomBatchRequestEntrySchema,
  AccountstatusesCustomBatchResponseSchema,
  AccountstatusesListResponseSchema,
  AccounttaxCustomBatchRequestEntrySchema,
  AccounttaxCustomBatchResponseSchema,
  AccounttaxListResponseSchema,
  CustomAttributeSchema,
  CustomGroupSchema,
  DatafeedFetchScheduleSchema,
  DatafeedFormatSchema,
  DatafeedSchema,
  DatafeedStatusSchema,
  DatafeedTargetSchema,
  DatafeedsCustomBatchRequestEntrySchema,
  DatafeedsCustomBatchResponseSchema,
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
  DatafeedstatusesCustomBatchRequestEntrySchema,
  DatafeedstatusesCustomBatchResponseSchema,
  DatafeedstatusesListResponseSchema,
  ErrorSchema,
  InstallmentSchema,
  InvoiceSummarySchema,
  LiaCountrySettingsSchema,
  LiaSettingsSchema,
  LiasettingsCustomBatchRequestEntrySchema,
  LiasettingsCustomBatchResponseSchema,
  LiasettingsGetAccessibleGmbAccountsResponseSchema,
  LiasettingsListPosDataProvidersResponseSchema,
  LiasettingsListResponseSchema,
  LiasettingsRequestGmbAccessResponseSchema,
  LiasettingsRequestInventoryVerificationResponseSchema,
  LiasettingsSetInventoryVerificationContactResponseSchema,
  LiasettingsSetPosDataProviderResponseSchema,
  LoyaltyPointsSchema,
  MerchantOrderReturnSchema,
  OrderMerchantProvidedAnnotationSchema,
  OrderSchema,
  OrderShipmentLineItemShipmentSchema,
  OrderinvoicesCreateChargeInvoiceResponseSchema,
  OrderinvoicesCreateRefundInvoiceResponseSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
  OrderreportsListDisbursementsResponseSchema,
  OrderreportsListTransactionsResponseSchema,
  OrderreturnsListResponseSchema,
  OrdersAcknowledgeResponseSchema,
  OrdersAdvanceTestOrderResponseSchema,
  OrdersCancelLineItemResponseSchema,
  OrdersCancelResponseSchema,
  OrdersCancelTestOrderByCustomerResponseSchema,
  OrdersCreateTestOrderResponseSchema,
  OrdersCreateTestReturnResponseSchema,
  OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
  OrdersCustomBatchRequestEntrySchema,
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
  OrdersCustomBatchResponseSchema,
  OrdersGetByMerchantOrderIdResponseSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundResponseSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnLineItemResponseSchema,
  OrdersReturnRefundLineItemResponseSchema,
  OrdersSetLineItemMetadataResponseSchema,
  OrdersShipLineItemsResponseSchema,
  OrdersUpdateLineItemShippingDetailsResponseSchema,
  OrdersUpdateMerchantOrderIdResponseSchema,
  OrdersUpdateShipmentResponseSchema,
  PosCustomBatchRequestEntrySchema,
  PosCustomBatchResponseSchema,
  PosInventoryResponseSchema,
  PosListResponseSchema,
  PosSaleResponseSchema,
  PosStoreSchema,
  PostalCodeGroupSchema,
  PriceSchema,
  ProductAspectSchema,
  ProductDestinationSchema,
  ProductSchema,
  ProductShippingDimensionSchema,
  ProductShippingSchema,
  ProductShippingWeightSchema,
  ProductStatusSchema,
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductsCustomBatchRequestEntrySchema,
  ProductsCustomBatchResponseSchema,
  ProductsListResponseSchema,
  ProductstatusesCustomBatchRequestEntrySchema,
  ProductstatusesCustomBatchResponseSchema,
  ProductstatusesListResponseSchema,
  ServiceSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  ShipmentInvoiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsCustomBatchRequestEntrySchema,
  ShippingsettingsCustomBatchResponseSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
  TestOrderSchema,
  WarehouseSchema,
} from './components'

export const contract = {
  getAccountsAuthinfo: oc
    .route({
      method: 'GET',
      path: '/accounts/authinfo',
      tags: ['accounts'],
      description: 'Returns information about the authenticated user.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(AccountsAuthInfoResponseSchema),
  postAccountsBatch: oc
    .route({
      method: 'POST',
      path: '/accounts/batch',
      tags: ['accounts'],
      description:
        'Retrieves, inserts, updates, and deletes multiple Merchant Center (sub-)accounts in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(AccountsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(AccountsCustomBatchResponseSchema),
  postAccountstatusesBatch: oc
    .route({
      method: 'POST',
      path: '/accountstatuses/batch',
      tags: ['accountstatuses'],
      description: 'Retrieves multiple Merchant Center account statuses in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'entries?': type(AccountstatusesCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(AccountstatusesCustomBatchResponseSchema),
  postAccounttaxBatch: oc
    .route({
      method: 'POST',
      path: '/accounttax/batch',
      tags: ['accounttax'],
      description: 'Retrieves and updates tax settings of multiple accounts in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(AccounttaxCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(AccounttaxCustomBatchResponseSchema),
  postDatafeedsBatch: oc
    .route({
      method: 'POST',
      path: '/datafeeds/batch',
      tags: ['datafeeds'],
      description:
        'Deletes, fetches, gets, inserts and updates multiple datafeeds in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(DatafeedsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(DatafeedsCustomBatchResponseSchema),
  postDatafeedstatusesBatch: oc
    .route({
      method: 'POST',
      path: '/datafeedstatuses/batch',
      tags: ['datafeedstatuses'],
      description: 'Gets multiple Merchant Center datafeed statuses in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'entries?': type(DatafeedstatusesCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(DatafeedstatusesCustomBatchResponseSchema),
  postLiasettingsBatch: oc
    .route({
      method: 'POST',
      path: '/liasettings/batch',
      tags: ['liasettings'],
      description:
        'Retrieves and/or updates the LIA settings of multiple accounts in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(LiasettingsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(LiasettingsCustomBatchResponseSchema),
  getLiasettingsPosdataproviders: oc
    .route({
      method: 'GET',
      path: '/liasettings/posdataproviders',
      tags: ['liasettings'],
      description:
        'Retrieves the list of POS data providers that have active settings for the all eiligible countries.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(LiasettingsListPosDataProvidersResponseSchema),
  postOrdersBatch: oc
    .route({
      method: 'POST',
      path: '/orders/batch',
      tags: ['orders'],
      description: 'Retrieves or modifies multiple orders in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'entries?': type(OrdersCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(OrdersCustomBatchResponseSchema),
  postPosBatch: oc
    .route({
      method: 'POST',
      path: '/pos/batch',
      tags: ['pos'],
      description: 'Batches multiple POS-related calls in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(PosCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(PosCustomBatchResponseSchema),
  postProductsBatch: oc
    .route({
      method: 'POST',
      path: '/products/batch',
      tags: ['products'],
      description: 'Retrieves, inserts, and deletes multiple products in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(ProductsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(ProductsCustomBatchResponseSchema),
  postProductstatusesBatch: oc
    .route({
      method: 'POST',
      path: '/productstatuses/batch',
      tags: ['productstatuses'],
      description: 'Gets the statuses of multiple products in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'includeAttributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(ProductstatusesCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(ProductstatusesCustomBatchResponseSchema),
  postShippingsettingsBatch: oc
    .route({
      method: 'POST',
      path: '/shippingsettings/batch',
      tags: ['shippingsettings'],
      description:
        'Retrieves and updates the shipping settings of multiple accounts in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entries?': type(ShippingsettingsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(ShippingsettingsCustomBatchResponseSchema),
  getMerchantIdAccounts: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accounts',
      tags: ['accounts'],
      description: 'Lists the sub-accounts in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(AccountsListResponseSchema),
  postMerchantIdAccounts: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts',
      tags: ['accounts'],
      description: 'Creates a Merchant Center sub-account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'adwordsLinks?': type(AccountAdwordsLinkSchema)
          .array()
          .describe(
            'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'businessInformation?': AccountBusinessInformationSchema,
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema,
        'id?': type('string').describe('Required for update. Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
        'reviewsUrl?': type('string').describe(
          '[DEPRECATED] This field is never returned and will be ignored if provided.',
        ),
        'sellerId?': type('string').describe(
          'Client-specific, locally-unique, internal ID for the child account.',
        ),
        'users?': type(AccountUserSchema)
          .array()
          .describe(
            'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
          ),
        'websiteUrl?': type('string').describe("The merchant's website."),
        'youtubeChannelLinks?': type(AccountYouTubeChannelLinkSchema)
          .array()
          .describe(
            'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
      }),
    )
    .output(AccountSchema),
  getMerchantIdAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accounts/{accountId}',
      tags: ['accounts'],
      description: 'Retrieves a Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(AccountSchema),
  putMerchantIdAccountsAccountId: oc
    .route({
      method: 'PUT',
      path: '/{merchantId}/accounts/{accountId}',
      tags: ['accounts'],
      description:
        'Updates a Merchant Center account. Any fields that are not provided are deleted from the resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'adwordsLinks?': type(AccountAdwordsLinkSchema)
          .array()
          .describe(
            'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'businessInformation?': AccountBusinessInformationSchema,
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema,
        'id?': type('string').describe('Required for update. Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
        'reviewsUrl?': type('string').describe(
          '[DEPRECATED] This field is never returned and will be ignored if provided.',
        ),
        'sellerId?': type('string').describe(
          'Client-specific, locally-unique, internal ID for the child account.',
        ),
        'users?': type(AccountUserSchema)
          .array()
          .describe(
            'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
          ),
        'websiteUrl?': type('string').describe("The merchant's website."),
        'youtubeChannelLinks?': type(AccountYouTubeChannelLinkSchema)
          .array()
          .describe(
            'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
      }),
    )
    .output(AccountSchema),
  deleteMerchantIdAccountsAccountId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/accounts/{accountId}',
      tags: ['accounts'],
      description: 'Deletes a Merchant Center sub-account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postMerchantIdAccountsAccountIdClaimwebsite: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts/{accountId}/claimwebsite',
      tags: ['accounts'],
      description: 'Claims the website of a Merchant Center sub-account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'overwrite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AccountsClaimWebsiteResponseSchema),
  postMerchantIdAccountsAccountIdLink: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts/{accountId}/link',
      tags: ['accounts'],
      description:
        'Performs an action on a link between two Merchant Center accounts, namely accountId and linkedAccountId.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'action?': type('string').describe(
          'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
        ),
        'linkType?': type('string').describe(
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
        ),
        'linkedAccountId?': type('string').describe('The ID of the linked account.'),
      }),
    )
    .output(AccountsLinkResponseSchema),
  getMerchantIdAccountstatuses: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accountstatuses',
      tags: ['accountstatuses'],
      description: 'Lists the statuses of the sub-accounts in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'destinations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(AccountstatusesListResponseSchema),
  getMerchantIdAccountstatusesAccountId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accountstatuses/{accountId}',
      tags: ['accountstatuses'],
      description:
        'Retrieves the status of a Merchant Center account. No itemLevelIssues are returned for multi-client accounts.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'destinations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(AccountStatusSchema),
  getMerchantIdAccounttax: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accounttax',
      tags: ['accounttax'],
      description: 'Lists the tax settings of the sub-accounts in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(AccounttaxListResponseSchema),
  getMerchantIdAccounttaxAccountId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accounttax/{accountId}',
      tags: ['accounttax'],
      description: 'Retrieves the tax settings of the account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(AccountTaxSchema),
  putMerchantIdAccounttaxAccountId: oc
    .route({
      method: 'PUT',
      path: '/{merchantId}/accounttax/{accountId}',
      tags: ['accounttax'],
      description:
        'Updates the tax settings of the account. Any fields that are not provided are deleted from the resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
        ),
        'rules?': type(AccountTaxTaxRuleSchema)
          .array()
          .describe(
            'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
          ),
      }),
    )
    .output(AccountTaxSchema),
  getMerchantIdDatafeeds: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/datafeeds',
      tags: ['datafeeds'],
      description: 'Lists the configurations for datafeeds in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(DatafeedsListResponseSchema),
  postMerchantIdDatafeeds: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/datafeeds',
      tags: ['datafeeds'],
      description: 'Registers a datafeed configuration with your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
        'contentLanguage?': type('string').describe(
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
        ),
        'contentType?': type('string').describe(
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
        ),
        'fetchSchedule?': DatafeedFetchScheduleSchema,
        'fileName?': type('string').describe(
          'Required. The filename of the feed. All feeds must have a unique file name.',
        ),
        'format?': DatafeedFormatSchema,
        'id?': type('string').describe('Required for update. The ID of the data feed.'),
        'intendedDestinations?': type('string[]').describe(
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
        ),
        'targetCountry?': type('string').describe(
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
        ),
        'targets?': type(DatafeedTargetSchema)
          .array()
          .describe('The targets this feed should apply to (country, language, destinations).'),
      }),
    )
    .output(DatafeedSchema),
  getMerchantIdDatafeedsDatafeedId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/datafeeds/{datafeedId}',
      tags: ['datafeeds'],
      description: 'Retrieves a datafeed configuration from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        datafeedId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(DatafeedSchema),
  putMerchantIdDatafeedsDatafeedId: oc
    .route({
      method: 'PUT',
      path: '/{merchantId}/datafeeds/{datafeedId}',
      tags: ['datafeeds'],
      description:
        'Updates a datafeed configuration of your Merchant Center account. Any fields that are not provided are deleted from the resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        datafeedId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
        ),
        'contentLanguage?': type('string').describe(
          '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
        ),
        'contentType?': type('string').describe(
          'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
        ),
        'fetchSchedule?': DatafeedFetchScheduleSchema,
        'fileName?': type('string').describe(
          'Required. The filename of the feed. All feeds must have a unique file name.',
        ),
        'format?': DatafeedFormatSchema,
        'id?': type('string').describe('Required for update. The ID of the data feed.'),
        'intendedDestinations?': type('string[]').describe(
          '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
        ),
        'targetCountry?': type('string').describe(
          '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
        ),
        'targets?': type(DatafeedTargetSchema)
          .array()
          .describe('The targets this feed should apply to (country, language, destinations).'),
      }),
    )
    .output(DatafeedSchema),
  deleteMerchantIdDatafeedsDatafeedId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/datafeeds/{datafeedId}',
      tags: ['datafeeds'],
      description: 'Deletes a datafeed configuration from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        datafeedId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postMerchantIdDatafeedsDatafeedIdFetchNow: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/datafeeds/{datafeedId}/fetchNow',
      tags: ['datafeeds'],
      description:
        'Invokes a fetch for the datafeed in your Merchant Center account. If you need to call this method more than once per day, we recommend you use the Products service to update your product data.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        datafeedId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(DatafeedsFetchNowResponseSchema),
  getMerchantIdDatafeedstatuses: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/datafeedstatuses',
      tags: ['datafeedstatuses'],
      description: 'Lists the statuses of the datafeeds in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(DatafeedstatusesListResponseSchema),
  getMerchantIdDatafeedstatusesDatafeedId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/datafeedstatuses/{datafeedId}',
      tags: ['datafeedstatuses'],
      description: 'Retrieves the status of a datafeed from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        datafeedId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'country?': type('string'),
        'language?': type('string'),
      }),
    )
    .output(DatafeedStatusSchema),
  getMerchantIdLiasettings: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/liasettings',
      tags: ['liasettings'],
      description: 'Lists the LIA settings of the sub-accounts in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(LiasettingsListResponseSchema),
  getMerchantIdLiasettingsAccountId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/liasettings/{accountId}',
      tags: ['liasettings'],
      description: 'Retrieves the LIA settings of the account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(LiaSettingsSchema),
  putMerchantIdLiasettingsAccountId: oc
    .route({
      method: 'PUT',
      path: '/{merchantId}/liasettings/{accountId}',
      tags: ['liasettings'],
      description:
        'Updates the LIA settings of the account. Any fields that are not provided are deleted from the resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'countrySettings?': type(LiaCountrySettingsSchema)
          .array()
          .describe('The LIA settings for each country.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
        ),
      }),
    )
    .output(LiaSettingsSchema),
  getMerchantIdLiasettingsAccountIdAccessiblegmbaccounts: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/liasettings/{accountId}/accessiblegmbaccounts',
      tags: ['liasettings'],
      description: 'Retrieves the list of accessible Google My Business accounts.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(LiasettingsGetAccessibleGmbAccountsResponseSchema),
  postMerchantIdLiasettingsAccountIdRequestgmbaccess: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/liasettings/{accountId}/requestgmbaccess',
      tags: ['liasettings'],
      description: 'Requests access to a specified Google My Business account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        gmbEmail: type('string'),
      }),
    )
    .output(LiasettingsRequestGmbAccessResponseSchema),
  postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/liasettings/{accountId}/requestinventoryverification/{country}',
      tags: ['liasettings'],
      description: 'Requests inventory validation for the specified country.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        country: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(LiasettingsRequestInventoryVerificationResponseSchema),
  postMerchantIdLiasettingsAccountIdSetinventoryverificationcontact: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/liasettings/{accountId}/setinventoryverificationcontact',
      tags: ['liasettings'],
      description: 'Sets the inventory verification contract for the specified country.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        country: type('string'),
        language: type('string'),
        contactName: type('string'),
        contactEmail: type('string'),
      }),
    )
    .output(LiasettingsSetInventoryVerificationContactResponseSchema),
  postMerchantIdLiasettingsAccountIdSetposdataprovider: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/liasettings/{accountId}/setposdataprovider',
      tags: ['liasettings'],
      description: 'Sets the POS data provider for the specified country.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        country: type('string'),
        'posDataProviderId?': type('string'),
        'posExternalAccountId?': type('string'),
      }),
    )
    .output(LiasettingsSetPosDataProviderResponseSchema),
  postMerchantIdOrderinvoicesOrderIdCreateChargeInvoice: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderinvoices/{orderId}/createChargeInvoice',
      tags: ['orderinvoices'],
      description:
        'Creates a charge invoice for a shipment group, and triggers a charge capture for orderinvoice enabled orders.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'invoiceId?': type('string').describe('[required] The ID of the invoice.'),
        'invoiceSummary?': InvoiceSummarySchema,
        'lineItemInvoices?': type(ShipmentInvoiceLineItemInvoiceSchema)
          .array()
          .describe('[required] Invoice details per line item.'),
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order.',
        ),
        'shipmentGroupId?': type('string').describe(
          '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
        ),
      }),
    )
    .output(OrderinvoicesCreateChargeInvoiceResponseSchema),
  postMerchantIdOrderinvoicesOrderIdCreateRefundInvoice: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderinvoices/{orderId}/createRefundInvoice',
      tags: ['orderinvoices'],
      description:
        'Creates a refund invoice for one or more shipment groups, and triggers a refund for orderinvoice enabled orders. This can only be used for line items that have previously been charged using `createChargeInvoice`. All amounts (except for the summary) are incremental with respect to the previous invoice.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'invoiceId?': type('string').describe('[required] The ID of the invoice.'),
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order.',
        ),
        'refundOnlyOption?':
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
        'returnOption?': OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
        'shipmentInvoices?': type(ShipmentInvoiceSchema)
          .array()
          .describe('Invoice details for different shipment groups.'),
      }),
    )
    .output(OrderinvoicesCreateRefundInvoiceResponseSchema),
  getMerchantIdOrderreportsDisbursements: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/orderreports/disbursements',
      tags: ['orderreports'],
      description: 'Retrieves a report for disbursements from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'disbursementEndDate?': type('string'),
        'disbursementStartDate?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(OrderreportsListDisbursementsResponseSchema),
  getMerchantIdOrderreportsDisbursementsDisbursementIdTransactions: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/orderreports/disbursements/{disbursementId}/transactions',
      tags: ['orderreports'],
      description:
        'Retrieves a list of transactions for a disbursement from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        disbursementId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'transactionEndDate?': type('string'),
        'transactionStartDate?': type('string'),
      }),
    )
    .output(OrderreportsListTransactionsResponseSchema),
  getMerchantIdOrderreturns: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/orderreturns',
      tags: ['orderreturns'],
      description: 'Lists order returns in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'createdEndDate?': type('string'),
        'createdStartDate?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderBy?': type("'RETURN_CREATION_TIME_DESC' | 'RETURN_CREATION_TIME_ASC'"),
        'pageToken?': type('string'),
      }),
    )
    .output(OrderreturnsListResponseSchema),
  getMerchantIdOrderreturnsReturnId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/orderreturns/{returnId}',
      tags: ['orderreturns'],
      description: 'Retrieves an order return from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        returnId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(MerchantOrderReturnSchema),
  getMerchantIdOrders: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/orders',
      tags: ['orders'],
      description: 'Lists the orders in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'acknowledged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderBy?': type('string'),
        'pageToken?': type('string'),
        'placedDateEnd?': type('string'),
        'placedDateStart?': type('string'),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ACTIVE' | 'COMPLETED' | 'CANCELED' | 'IN_PROGRESS' | 'PENDING_SHIPMENT' | 'PARTIALLY_SHIPPED' | 'SHIPPED' | 'PARTIALLY_DELIVERED' | 'DELIVERED' | 'PARTIALLY_RETURNED' | 'RETURNED'",
          ).array(),
        ),
      }),
    )
    .output(OrdersListResponseSchema),
  getMerchantIdOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/orders/{orderId}',
      tags: ['orders'],
      description: 'Retrieves an order from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(OrderSchema),
  postMerchantIdOrdersOrderIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/acknowledge',
      tags: ['orders'],
      description: 'Marks an order as acknowledged.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
      }),
    )
    .output(OrdersAcknowledgeResponseSchema),
  postMerchantIdOrdersOrderIdCancel: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/cancel',
      tags: ['orders'],
      description: 'Cancels all line items in an order, making a full refund.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersCancelResponseSchema),
  postMerchantIdOrdersOrderIdCancelLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/cancelLineItem',
      tags: ['orders'],
      description: 'Cancels a line item, making a full refund.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'amount?': PriceSchema,
        'amountPretax?': PriceSchema,
        'amountTax?': PriceSchema,
        'lineItemId?': type('string').describe(
          'The ID of the line item to cancel. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to cancel.',
        ),
        'reason?': type('string').describe(
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersCancelLineItemResponseSchema),
  postMerchantIdOrdersOrderIdInStoreRefundLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/inStoreRefundLineItem',
      tags: ['orders'],
      description:
        'Deprecated. Notifies that item return and refund was handled directly by merchant outside of Google payments processing (e.g. cash refund done in store). Note: We recommend calling the returnrefundlineitem method to refund in-store returns. We will issue the refund directly to the customer. This helps to prevent possible differences arising between merchant and Google transaction records. We also recommend having the point of sale system communicate with Google to ensure that customers do not receive a double refund by first refunding via Google then via an in-store return.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'amountPretax?': PriceSchema,
        'amountTax?': PriceSchema,
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return and refund.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema),
  postMerchantIdOrdersOrderIdRefund: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/refund',
      tags: ['orders'],
      description: 'Deprecated, please use returnRefundLineItem instead.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'amount?': PriceSchema,
        'amountPretax?': PriceSchema,
        'amountTax?': PriceSchema,
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersRefundResponseSchema),
  postMerchantIdOrdersOrderIdRejectReturnLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/rejectReturnLineItem',
      tags: ['orders'],
      description: 'Rejects return on an line item.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return and refund.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersRejectReturnLineItemResponseSchema),
  postMerchantIdOrdersOrderIdReturnLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/returnLineItem',
      tags: ['orders'],
      description: 'Returns a line item.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersReturnLineItemResponseSchema),
  postMerchantIdOrdersOrderIdReturnRefundLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/returnRefundLineItem',
      tags: ['orders'],
      description:
        'Returns and refunds a line item. Note that this method can only be called on fully shipped orders. Please also note that the Orderreturns API is the preferred way to handle returns after you receive a return from a customer. You can use Orderreturns.list or Orderreturns.get to search for the return, and then use Orderreturns.processreturn to issue the refund. If the return cannot be found, then we recommend using this API to issue a refund.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'amountPretax?': PriceSchema,
        'amountTax?': PriceSchema,
        'lineItemId?': type('string').describe(
          'The ID of the line item to return. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'The quantity to return and refund. Quantity is required.',
        ),
        'reason?': type('string').describe(
          'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
      }),
    )
    .output(OrdersReturnRefundLineItemResponseSchema),
  postMerchantIdOrdersOrderIdSetLineItemMetadata: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/setLineItemMetadata',
      tags: ['orders'],
      description:
        'Sets (or overrides if it already exists) merchant provided annotations in the form of key-value pairs. A common use case would be to supply us with additional structured information about a line item that cannot be provided via other methods. Submitted key-value pairs can be retrieved as part of the orders resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'annotations?': type(OrderMerchantProvidedAnnotationSchema).array(),
        'lineItemId?': type('string').describe(
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
      }),
    )
    .output(OrdersSetLineItemMetadataResponseSchema),
  postMerchantIdOrdersOrderIdShipLineItems: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/shipLineItems',
      tags: ['orders'],
      description: 'Marks line item(s) as shipped.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'carrier?': type('string').describe(
          'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
        ),
        'lineItems?': type(OrderShipmentLineItemShipmentSchema)
          .array()
          .describe('Line items to ship.'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'shipmentGroupId?': type('string').describe(
          'ID of the shipment group. Required for orders that use the orderinvoices service.',
        ),
        'shipmentId?': type('string').describe(
          'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
        ),
        'shipmentInfos?': type(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
          .array()
          .describe(
            'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
          ),
        'trackingId?': type('string').describe(
          'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
        ),
      }),
    )
    .output(OrdersShipLineItemsResponseSchema),
  postMerchantIdOrdersOrderIdTestreturn: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/testreturn',
      tags: ['orders'],
      description: 'Sandbox only. Creates a test return.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'items?': type(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema)
          .array()
          .describe('Returned items.'),
      }),
    )
    .output(OrdersCreateTestReturnResponseSchema),
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetails: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/updateLineItemShippingDetails',
      tags: ['orders'],
      description: 'Updates ship by and delivery by dates for a line item.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'deliverByDate?': type('string').describe(
          'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
        ),
        'lineItemId?': type('string').describe(
          'The ID of the line item to set metadata. Either lineItemId or productId is required.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'productId?': type('string').describe(
          'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
        ),
        'shipByDate?': type('string').describe(
          'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
        ),
      }),
    )
    .output(OrdersUpdateLineItemShippingDetailsResponseSchema),
  postMerchantIdOrdersOrderIdUpdateMerchantOrderId: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/updateMerchantOrderId',
      tags: ['orders'],
      description: 'Updates the merchant order ID for a given order.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'merchantOrderId?': type('string').describe(
          'The merchant order id to be assigned to the order. Must be unique per merchant.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
      }),
    )
    .output(OrdersUpdateMerchantOrderIdResponseSchema),
  postMerchantIdOrdersOrderIdUpdateShipment: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/updateShipment',
      tags: ['orders'],
      description: "Updates a shipment's status, carrier, and/or tracking ID.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'carrier?': type('string').describe(
          'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
        ),
        'deliveryDate?': type('string').describe(
          'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'shipmentId?': type('string').describe('The ID of the shipment.'),
        'status?': type('string').describe(
          'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
        ),
        'trackingId?': type('string').describe(
          'The tracking ID for the shipment. Not updated if missing.',
        ),
      }),
    )
    .output(OrdersUpdateShipmentResponseSchema),
  getMerchantIdOrdersbymerchantidMerchantOrderId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/ordersbymerchantid/{merchantOrderId}',
      tags: ['orders'],
      description: 'Retrieves an order using merchant order ID.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        merchantOrderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(OrdersGetByMerchantOrderIdResponseSchema),
  postMerchantIdPosTargetMerchantIdInventory: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/pos/{targetMerchantId}/inventory',
      tags: ['pos'],
      description: 'Submit inventory for the given merchant.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        targetMerchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'gtin?': type('string').describe('Global Trade Item Number.'),
        'itemId?': type('string').describe('Required. A unique identifier for the item.'),
        'price?': PriceSchema,
        'quantity?': type('string').describe('Required. The available quantity of the item.'),
        'storeCode?': type('string').describe(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
        ),
        'targetCountry?': type('string').describe(
          'Required. The CLDR territory code for the item.',
        ),
        'timestamp?': type('string').describe(
          'Required. The inventory timestamp, in ISO 8601 format.',
        ),
      }),
    )
    .output(PosInventoryResponseSchema),
  postMerchantIdPosTargetMerchantIdSale: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/pos/{targetMerchantId}/sale',
      tags: ['pos'],
      description: 'Submit a sale event for the given merchant.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        targetMerchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'gtin?': type('string').describe('Global Trade Item Number.'),
        'itemId?': type('string').describe('Required. A unique identifier for the item.'),
        'price?': PriceSchema,
        'quantity?': type('string').describe(
          'Required. The relative change of the available quantity. Negative for items returned.',
        ),
        'saleId?': type('string').describe('A unique ID to group items from the same sale event.'),
        'storeCode?': type('string').describe(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
        ),
        'targetCountry?': type('string').describe(
          'Required. The CLDR territory code for the item.',
        ),
        'timestamp?': type('string').describe(
          'Required. The inventory timestamp, in ISO 8601 format.',
        ),
      }),
    )
    .output(PosSaleResponseSchema),
  getMerchantIdPosTargetMerchantIdStore: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/pos/{targetMerchantId}/store',
      tags: ['pos'],
      description: 'Lists the stores of the target merchant.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        targetMerchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(PosListResponseSchema),
  postMerchantIdPosTargetMerchantIdStore: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/pos/{targetMerchantId}/store',
      tags: ['pos'],
      description: 'Creates a store for the given merchant.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        targetMerchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gcidCategory?': type('string[]').describe('The business type of the store.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
        ),
        'phoneNumber?': type('string').describe('The store phone number.'),
        'placeId?': type('string').describe('The Google Place Id of the store location.'),
        'storeAddress?': type('string').describe('Required. The street address of the store.'),
        'storeCode?': type('string').describe(
          'Required. A store identifier that is unique for the given merchant.',
        ),
        'storeName?': type('string').describe('The merchant or store name.'),
        'websiteUrl?': type('string').describe('The website url for the store or merchant.'),
      }),
    )
    .output(PosStoreSchema),
  getMerchantIdPosTargetMerchantIdStoreStoreCode: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
      tags: ['pos'],
      description: 'Retrieves information about the given store.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        targetMerchantId: type('string'),
        storeCode: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(PosStoreSchema),
  deleteMerchantIdPosTargetMerchantIdStoreStoreCode: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
      tags: ['pos'],
      description: 'Deletes a store for the given merchant.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        targetMerchantId: type('string'),
        storeCode: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getMerchantIdProducts: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/products',
      tags: ['products'],
      description:
        'Lists the products in your Merchant Center account. The response might contain fewer items than specified by maxResults. Rely on nextPageToken to determine if there are more items to be requested.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'includeInvalidInsertedItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ProductsListResponseSchema),
  postMerchantIdProducts: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/products',
      tags: ['products'],
      description:
        'Uploads a product to your Merchant Center account. If an item with the same channel, contentLanguage, offerId, and targetCountry already exists, this method updates that entry.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'additionalImageLinks?': type('string[]').describe(
          'Additional URLs of images of the item.',
        ),
        'additionalProductTypes?': type('string[]').describe(
          'Additional categories of the item (formatted as in products data specification).',
        ),
        'adult?': type('boolean').describe(
          'Should be set to true if the item is targeted towards adults.',
        ),
        'adwordsGrouping?': type('string').describe(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
        'adwordsLabels?': type('string[]').describe(
          'Similar to adwords_grouping, but only works on CPC.',
        ),
        'adwordsRedirect?': type('string').describe(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
        'ageGroup?': type('string').describe(
          'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
        ),
        'aspects?': type(ProductAspectSchema).array().describe('Deprecated. Do not use.'),
        'availability?': type('string').describe(
          'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
        ),
        'availabilityDate?': type('string').describe(
          'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
        ),
        'brand?': type('string').describe('Brand of the item.'),
        'canonicalLink?': type('string').describe(
          "URL for the canonical version of your item's landing page.",
        ),
        'channel?': type('string').describe(
          'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
        ),
        'color?': type('string').describe('Color of the item.'),
        'condition?': type('string').describe(
          'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
        ),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'costOfGoodsSold?': PriceSchema,
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          ),
        'customGroups?': type(CustomGroupSchema)
          .array()
          .describe('A list of custom (merchant-provided) custom attribute groups.'),
        'customLabel0?': type('string').describe(
          'Custom label 0 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel1?': type('string').describe(
          'Custom label 1 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel2?': type('string').describe(
          'Custom label 2 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel3?': type('string').describe(
          'Custom label 3 for custom grouping of items in a Shopping campaign.',
        ),
        'customLabel4?': type('string').describe(
          'Custom label 4 for custom grouping of items in a Shopping campaign.',
        ),
        'description?': type('string').describe('Description of the item.'),
        'destinations?': type(ProductDestinationSchema)
          .array()
          .describe('Specifies the intended destinations for the product.'),
        'displayAdsId?': type('string').describe(
          'An identifier for an item for dynamic remarketing campaigns.',
        ),
        'displayAdsLink?': type('string').describe(
          "URL directly to your item's landing page for dynamic remarketing campaigns.",
        ),
        'displayAdsSimilarIds?': type('string[]').describe('Advertiser-specified recommendations.'),
        'displayAdsTitle?': type('string').describe(
          'Title of an item for dynamic remarketing campaigns.',
        ),
        'displayAdsValue?': type('number').describe(
          'Offer margin for dynamic remarketing campaigns.',
        ),
        'energyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
        'expirationDate?': type('string').describe(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
        'gender?': type('string').describe(
          'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
        ),
        'googleProductCategory?': type('string').describe(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
        'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
        'id?': type('string').describe(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
        ),
        'identifierExists?': type('boolean').describe(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
        'imageLink?': type('string').describe('URL of an image of the item.'),
        'installment?': InstallmentSchema,
        'isBundle?': type('boolean').describe(
          'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
        ),
        'itemGroupId?': type('string').describe(
          'Shared identifier for all variants of the same product.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
        ),
        'link?': type('string').describe(
          "URL directly linking to your item's page on your website.",
        ),
        'loyaltyPoints?': LoyaltyPointsSchema,
        'material?': type('string').describe('The material of which the item is made.'),
        'maxEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
        'maxHandlingTime?': type('string').describe(
          'Maximal product handling time (in business days).',
        ),
        'minEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
        ),
        'minHandlingTime?': type('string').describe(
          'Minimal product handling time (in business days).',
        ),
        'mobileLink?': type('string').describe(
          "URL for the mobile-optimized version of your item's landing page.",
        ),
        'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
        'multipack?': type('string').describe(
          'The number of identical products in a merchant-defined multipack.',
        ),
        'offerId?': type('string').describe(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
        'onlineOnly?': type('boolean').describe('Deprecated.'),
        'pattern?': type('string').describe("The item's pattern (e.g. polka dots)."),
        'price?': PriceSchema,
        'productType?': type('string').describe(
          'Your category of the item (formatted as in products data specification).',
        ),
        'promotionIds?': type('string[]').describe('The unique ID of a promotion.'),
        'salePrice?': PriceSchema,
        'salePriceEffectiveDate?': type('string').describe(
          'Date range during which the item is on sale (see products data specification ).',
        ),
        'sellOnGoogleQuantity?': type('string').describe(
          'The quantity of the product that is available for selling on Google. Supported only for online products.',
        ),
        'shipping?': type(ProductShippingSchema).array().describe('Shipping rules.'),
        'shippingHeight?': ProductShippingDimensionSchema,
        'shippingLabel?': type('string').describe(
          'The shipping label of the product, used to group product in account-level shipping rules.',
        ),
        'shippingLength?': ProductShippingDimensionSchema,
        'shippingWeight?': ProductShippingWeightSchema,
        'shippingWidth?': ProductShippingDimensionSchema,
        'sizeSystem?': type('string').describe(
          'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
        ),
        'sizeType?': type('string').describe(
          'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
        ),
        'sizes?': type('string[]').describe(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
        'source?': type('string').describe(
          'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
        'targetCountry?': type('string').describe(
          'Required. The CLDR territory code for the item.',
        ),
        'taxes?': type(ProductTaxSchema).array().describe('Tax information.'),
        'title?': type('string').describe('Title of the item.'),
        'unitPricingBaseMeasure?': ProductUnitPricingBaseMeasureSchema,
        'unitPricingMeasure?': ProductUnitPricingMeasureSchema,
        'validatedDestinations?': type('string[]').describe(
          'Deprecated. The read-only list of intended destinations which passed validation.',
        ),
        'warnings?': type(ErrorSchema).array().describe('Read-only warnings.'),
      }),
    )
    .output(ProductSchema),
  getMerchantIdProductsProductId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/products/{productId}',
      tags: ['products'],
      description: 'Retrieves a product from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        productId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ProductSchema),
  deleteMerchantIdProductsProductId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/products/{productId}',
      tags: ['products'],
      description: 'Deletes a product from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        productId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getMerchantIdProductstatuses: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/productstatuses',
      tags: ['productstatuses'],
      description: 'Lists the statuses of the products in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'destinations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeAttributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeInvalidInsertedItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ProductstatusesListResponseSchema),
  getMerchantIdProductstatusesProductId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/productstatuses/{productId}',
      tags: ['productstatuses'],
      description: 'Gets the status of a product from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        productId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'destinations?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeAttributes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ProductStatusSchema),
  getMerchantIdShippingsettings: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/shippingsettings',
      tags: ['shippingsettings'],
      description:
        'Lists the shipping settings of the sub-accounts in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ShippingsettingsListResponseSchema),
  getMerchantIdShippingsettingsAccountId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/shippingsettings/{accountId}',
      tags: ['shippingsettings'],
      description: 'Retrieves the shipping settings of the account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ShippingSettingsSchema),
  putMerchantIdShippingsettingsAccountId: oc
    .route({
      method: 'PUT',
      path: '/{merchantId}/shippingsettings/{accountId}',
      tags: ['shippingsettings'],
      description:
        'Updates the shipping settings of the account. Any fields that are not provided are deleted from the resource.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        accountId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'postalCodeGroups?': type(PostalCodeGroupSchema)
          .array()
          .describe(
            'A list of postal code groups that can be referred to in `services`. Optional.',
          ),
        'services?': type(ServiceSchema)
          .array()
          .describe("The target account's list of services. Optional."),
        'warehouses?': type(WarehouseSchema)
          .array()
          .describe('Optional. A list of warehouses which can be referred to in `services`.'),
      }),
    )
    .output(ShippingSettingsSchema),
  getMerchantIdSupportedCarriers: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/supportedCarriers',
      tags: ['shippingsettings'],
      description: 'Retrieves supported carriers and carrier services for an account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ShippingsettingsGetSupportedCarriersResponseSchema),
  getMerchantIdSupportedHolidays: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/supportedHolidays',
      tags: ['shippingsettings'],
      description: 'Retrieves supported holidays for an account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ShippingsettingsGetSupportedHolidaysResponseSchema),
  getMerchantIdSupportedPickupServices: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/supportedPickupServices',
      tags: ['shippingsettings'],
      description: 'Retrieves supported pickup services for an account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ShippingsettingsGetSupportedPickupServicesResponseSchema),
  postMerchantIdTestorders: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/testorders',
      tags: ['orders'],
      description: 'Sandbox only. Creates a test order.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'country?': type('string').describe(
          'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
        ),
        'templateName?': type('string').describe(
          'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
        ),
        'testOrder?': TestOrderSchema,
      }),
    )
    .output(OrdersCreateTestOrderResponseSchema),
  postMerchantIdTestordersOrderIdAdvance: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/testorders/{orderId}/advance',
      tags: ['orders'],
      description:
        'Sandbox only. Moves a test order from state "`inProgress`" to state "`pendingShipment`".',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(OrdersAdvanceTestOrderResponseSchema),
  postMerchantIdTestordersOrderIdCancelByCustomer: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/testorders/{orderId}/cancelByCustomer',
      tags: ['orders'],
      description: 'Sandbox only. Cancels a test order for customer-initiated cancellation.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        orderId: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'reason?': type('string').describe(
          'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
        ),
      }),
    )
    .output(OrdersCancelTestOrderByCustomerResponseSchema),
  getMerchantIdTestordertemplatesTemplateName: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/testordertemplates/{templateName}',
      tags: ['orders'],
      description:
        'Sandbox only. Retrieves an order template that can be used to quickly create a new order in sandbox.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        merchantId: type('string'),
        templateName: type("'TEMPLATE1' | 'TEMPLATE2' | 'TEMPLATE1A' | 'TEMPLATE1B' | 'TEMPLATE3'"),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'country?': type('string'),
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema),
}
