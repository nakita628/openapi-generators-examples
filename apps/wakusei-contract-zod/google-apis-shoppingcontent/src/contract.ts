import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(AccountsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        entries: z
          .array(AccountstatusesCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(AccounttaxCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(DatafeedsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        entries: z
          .array(DatafeedstatusesCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(LiasettingsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        entries: z
          .array(OrdersCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(PosCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(ProductsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeAttributes: z.stringbool().exactOptional(),
        entries: z
          .array(ProductstatusesCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        entries: z
          .array(ShippingsettingsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        adultContent: z
          .boolean()
          .meta({ description: 'Indicates whether the merchant sells adult content.' })
          .exactOptional(),
        adwordsLinks: z
          .array(AccountAdwordsLinkSchema)
          .meta({
            description:
              'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
          })
          .exactOptional(),
        businessInformation: AccountBusinessInformationSchema.exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Required for update. Merchant Center account ID.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. Display name for the account.' })
          .exactOptional(),
        reviewsUrl: z
          .string()
          .meta({
            description:
              '[DEPRECATED] This field is never returned and will be ignored if provided.',
          })
          .exactOptional(),
        sellerId: z
          .string()
          .meta({
            description: 'Client-specific, locally-unique, internal ID for the child account.',
          })
          .exactOptional(),
        users: z
          .array(AccountUserSchema)
          .meta({
            description:
              'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
          })
          .exactOptional(),
        websiteUrl: z.string().meta({ description: "The merchant's website." }).exactOptional(),
        youtubeChannelLinks: z
          .array(AccountYouTubeChannelLinkSchema)
          .meta({
            description:
              'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        adultContent: z
          .boolean()
          .meta({ description: 'Indicates whether the merchant sells adult content.' })
          .exactOptional(),
        adwordsLinks: z
          .array(AccountAdwordsLinkSchema)
          .meta({
            description:
              'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
          })
          .exactOptional(),
        businessInformation: AccountBusinessInformationSchema.exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Required for update. Merchant Center account ID.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. Display name for the account.' })
          .exactOptional(),
        reviewsUrl: z
          .string()
          .meta({
            description:
              '[DEPRECATED] This field is never returned and will be ignored if provided.',
          })
          .exactOptional(),
        sellerId: z
          .string()
          .meta({
            description: 'Client-specific, locally-unique, internal ID for the child account.',
          })
          .exactOptional(),
        users: z
          .array(AccountUserSchema)
          .meta({
            description:
              'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
          })
          .exactOptional(),
        websiteUrl: z.string().meta({ description: "The merchant's website." }).exactOptional(),
        youtubeChannelLinks: z
          .array(AccountYouTubeChannelLinkSchema)
          .meta({
            description:
              'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        overwrite: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .string()
          .meta({
            description:
              'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
          })
          .exactOptional(),
        linkType: z
          .string()
          .meta({
            description:
              'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
          })
          .exactOptional(),
        linkedAccountId: z
          .string()
          .meta({ description: 'The ID of the linked account.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
          })
          .exactOptional(),
        rules: z
          .array(AccountTaxTaxRuleSchema)
          .meta({
            description:
              'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        attributeLanguage: z
          .string()
          .meta({
            description:
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
          })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({
            description:
              '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
          })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
          })
          .exactOptional(),
        fetchSchedule: DatafeedFetchScheduleSchema.exactOptional(),
        fileName: z
          .string()
          .meta({
            description:
              'Required. The filename of the feed. All feeds must have a unique file name.',
          })
          .exactOptional(),
        format: DatafeedFormatSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Required for update. The ID of the data feed.' })
          .exactOptional(),
        intendedDestinations: z
          .array(z.string())
          .meta({
            description:
              '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required for insert. A descriptive name of the data feed.' })
          .exactOptional(),
        targetCountry: z
          .string()
          .meta({
            description:
              '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
          })
          .exactOptional(),
        targets: z
          .array(DatafeedTargetSchema)
          .meta({
            description: 'The targets this feed should apply to (country, language, destinations).',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        datafeedId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        datafeedId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        attributeLanguage: z
          .string()
          .meta({
            description:
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
          })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({
            description:
              '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
          })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
          })
          .exactOptional(),
        fetchSchedule: DatafeedFetchScheduleSchema.exactOptional(),
        fileName: z
          .string()
          .meta({
            description:
              'Required. The filename of the feed. All feeds must have a unique file name.',
          })
          .exactOptional(),
        format: DatafeedFormatSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Required for update. The ID of the data feed.' })
          .exactOptional(),
        intendedDestinations: z
          .array(z.string())
          .meta({
            description:
              '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required for insert. A descriptive name of the data feed.' })
          .exactOptional(),
        targetCountry: z
          .string()
          .meta({
            description:
              '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
          })
          .exactOptional(),
        targets: z
          .array(DatafeedTargetSchema)
          .meta({
            description: 'The targets this feed should apply to (country, language, destinations).',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        datafeedId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        datafeedId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        datafeedId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
        language: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        countrySettings: z
          .array(LiaCountrySettingsSchema)
          .meta({ description: 'The LIA settings for each country.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        gmbEmail: z.string(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        country: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string(),
        language: z.string(),
        contactName: z.string(),
        contactEmail: z.string(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string(),
        posDataProviderId: z.string().exactOptional(),
        posExternalAccountId: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        invoiceId: z
          .string()
          .meta({ description: '[required] The ID of the invoice.' })
          .exactOptional(),
        invoiceSummary: InvoiceSummarySchema.exactOptional(),
        lineItemInvoices: z
          .array(ShipmentInvoiceLineItemInvoiceSchema)
          .meta({ description: '[required] Invoice details per line item.' })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description:
              '[required] The ID of the operation, unique across all operations for a given order.',
          })
          .exactOptional(),
        shipmentGroupId: z
          .string()
          .meta({
            description:
              '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        invoiceId: z
          .string()
          .meta({ description: '[required] The ID of the invoice.' })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description:
              '[required] The ID of the operation, unique across all operations for a given order.',
          })
          .exactOptional(),
        refundOnlyOption:
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.exactOptional(),
        returnOption:
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.exactOptional(),
        shipmentInvoices: z
          .array(ShipmentInvoiceSchema)
          .meta({ description: 'Invoice details for different shipment groups.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        disbursementEndDate: z.string().exactOptional(),
        disbursementStartDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        disbursementId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        transactionEndDate: z.string().exactOptional(),
        transactionStartDate: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createdEndDate: z.string().exactOptional(),
        createdStartDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        returnId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acknowledged: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placedDateEnd: z.string().exactOptional(),
        placedDateStart: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'ACTIVE',
                'COMPLETED',
                'CANCELED',
                'IN_PROGRESS',
                'PENDING_SHIPMENT',
                'PARTIALLY_SHIPPED',
                'SHIPPED',
                'PARTIALLY_DELIVERED',
                'DELIVERED',
                'PARTIALLY_RETURNED',
                'RETURNED',
              ]),
            ),
          )
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        amount: PriceSchema.exactOptional(),
        amountPretax: PriceSchema.exactOptional(),
        amountTax: PriceSchema.exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to cancel. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        quantity: z.uint32().meta({ description: 'The quantity to cancel.' }).exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        amountPretax: PriceSchema.exactOptional(),
        amountTax: PriceSchema.exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to return. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        quantity: z
          .uint32()
          .meta({ description: 'The quantity to return and refund.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        amount: PriceSchema.exactOptional(),
        amountPretax: PriceSchema.exactOptional(),
        amountTax: PriceSchema.exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to return. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        quantity: z
          .uint32()
          .meta({ description: 'The quantity to return and refund.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to return. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        quantity: z.uint32().meta({ description: 'The quantity to return.' }).exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        amountPretax: PriceSchema.exactOptional(),
        amountTax: PriceSchema.exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to return. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        quantity: z
          .uint32()
          .meta({ description: 'The quantity to return and refund. Quantity is required.' })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        annotations: z.array(OrderMerchantProvidedAnnotationSchema).exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to set metadata. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        carrier: z
          .string()
          .meta({
            description:
              'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
          })
          .exactOptional(),
        lineItems: z
          .array(OrderShipmentLineItemShipmentSchema)
          .meta({ description: 'Line items to ship.' })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        shipmentGroupId: z
          .string()
          .meta({
            description:
              'ID of the shipment group. Required for orders that use the orderinvoices service.',
          })
          .exactOptional(),
        shipmentId: z
          .string()
          .meta({
            description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
          })
          .exactOptional(),
        shipmentInfos: z
          .array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
          .meta({
            description:
              'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
          })
          .exactOptional(),
        trackingId: z
          .string()
          .meta({
            description:
              'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        items: z
          .array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema)
          .meta({ description: 'Returned items.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        deliverByDate: z
          .string()
          .meta({
            description:
              'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
          })
          .exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description:
              'The ID of the line item to set metadata. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        productId: z
          .string()
          .meta({
            description:
              'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
          })
          .exactOptional(),
        shipByDate: z
          .string()
          .meta({
            description:
              'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantOrderId: z
          .string()
          .meta({
            description:
              'The merchant order id to be assigned to the order. Must be unique per merchant.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        carrier: z
          .string()
          .meta({
            description:
              'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
          })
          .exactOptional(),
        deliveryDate: z
          .string()
          .meta({
            description:
              'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        shipmentId: z.string().meta({ description: 'The ID of the shipment.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
          })
          .exactOptional(),
        trackingId: z
          .string()
          .meta({ description: 'The tracking ID for the shipment. Not updated if missing.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        merchantOrderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        targetMerchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
          .exactOptional(),
        gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'Required. A unique identifier for the item.' })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        quantity: z
          .string()
          .meta({ description: 'Required. The available quantity of the item.' })
          .exactOptional(),
        storeCode: z
          .string()
          .meta({
            description:
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
          })
          .exactOptional(),
        targetCountry: z
          .string()
          .meta({ description: 'Required. The CLDR territory code for the item.' })
          .exactOptional(),
        timestamp: z
          .string()
          .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        targetMerchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
          .exactOptional(),
        gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'Required. A unique identifier for the item.' })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        quantity: z
          .string()
          .meta({
            description:
              'Required. The relative change of the available quantity. Negative for items returned.',
          })
          .exactOptional(),
        saleId: z
          .string()
          .meta({ description: 'A unique ID to group items from the same sale event.' })
          .exactOptional(),
        storeCode: z
          .string()
          .meta({
            description:
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
          })
          .exactOptional(),
        targetCountry: z
          .string()
          .meta({ description: 'Required. The CLDR territory code for the item.' })
          .exactOptional(),
        timestamp: z
          .string()
          .meta({ description: 'Required. The inventory timestamp, in ISO 8601 format.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        targetMerchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        targetMerchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        gcidCategory: z
          .array(z.string())
          .meta({ description: 'The business type of the store.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
          })
          .exactOptional(),
        phoneNumber: z.string().meta({ description: 'The store phone number.' }).exactOptional(),
        placeId: z
          .string()
          .meta({ description: 'The Google Place Id of the store location.' })
          .exactOptional(),
        storeAddress: z
          .string()
          .meta({ description: 'Required. The street address of the store.' })
          .exactOptional(),
        storeCode: z
          .string()
          .meta({
            description: 'Required. A store identifier that is unique for the given merchant.',
          })
          .exactOptional(),
        storeName: z.string().meta({ description: 'The merchant or store name.' }).exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'The website url for the store or merchant.' })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        targetMerchantId: z.string(),
        storeCode: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        targetMerchantId: z.string(),
        storeCode: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeInvalidInsertedItems: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        additionalImageLinks: z
          .array(z.string())
          .meta({ description: 'Additional URLs of images of the item.' })
          .exactOptional(),
        additionalProductTypes: z
          .array(z.string())
          .meta({
            description:
              'Additional categories of the item (formatted as in products data specification).',
          })
          .exactOptional(),
        adult: z
          .boolean()
          .meta({ description: 'Should be set to true if the item is targeted towards adults.' })
          .exactOptional(),
        adwordsGrouping: z
          .string()
          .meta({
            description:
              'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
          })
          .exactOptional(),
        adwordsLabels: z
          .array(z.string())
          .meta({ description: 'Similar to adwords_grouping, but only works on CPC.' })
          .exactOptional(),
        adwordsRedirect: z
          .string()
          .meta({
            description:
              'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
          })
          .exactOptional(),
        ageGroup: z
          .string()
          .meta({
            description:
              'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
          })
          .exactOptional(),
        aspects: z
          .array(ProductAspectSchema)
          .meta({ description: 'Deprecated. Do not use.' })
          .exactOptional(),
        availability: z
          .string()
          .meta({
            description:
              'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
          })
          .exactOptional(),
        availabilityDate: z
          .string()
          .meta({
            description:
              'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
          })
          .exactOptional(),
        brand: z.string().meta({ description: 'Brand of the item.' }).exactOptional(),
        canonicalLink: z
          .string()
          .meta({ description: "URL for the canonical version of your item's landing page." })
          .exactOptional(),
        channel: z
          .string()
          .meta({
            description:
              'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
          })
          .exactOptional(),
        color: z.string().meta({ description: 'Color of the item.' }).exactOptional(),
        condition: z
          .string()
          .meta({
            description:
              'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
          })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
          .exactOptional(),
        costOfGoodsSold: PriceSchema.exactOptional(),
        customAttributes: z
          .array(CustomAttributeSchema)
          .meta({
            description:
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          })
          .exactOptional(),
        customGroups: z
          .array(CustomGroupSchema)
          .meta({ description: 'A list of custom (merchant-provided) custom attribute groups.' })
          .exactOptional(),
        customLabel0: z
          .string()
          .meta({
            description: 'Custom label 0 for custom grouping of items in a Shopping campaign.',
          })
          .exactOptional(),
        customLabel1: z
          .string()
          .meta({
            description: 'Custom label 1 for custom grouping of items in a Shopping campaign.',
          })
          .exactOptional(),
        customLabel2: z
          .string()
          .meta({
            description: 'Custom label 2 for custom grouping of items in a Shopping campaign.',
          })
          .exactOptional(),
        customLabel3: z
          .string()
          .meta({
            description: 'Custom label 3 for custom grouping of items in a Shopping campaign.',
          })
          .exactOptional(),
        customLabel4: z
          .string()
          .meta({
            description: 'Custom label 4 for custom grouping of items in a Shopping campaign.',
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Description of the item.' }).exactOptional(),
        destinations: z
          .array(ProductDestinationSchema)
          .meta({ description: 'Specifies the intended destinations for the product.' })
          .exactOptional(),
        displayAdsId: z
          .string()
          .meta({ description: 'An identifier for an item for dynamic remarketing campaigns.' })
          .exactOptional(),
        displayAdsLink: z
          .string()
          .meta({
            description:
              "URL directly to your item's landing page for dynamic remarketing campaigns.",
          })
          .exactOptional(),
        displayAdsSimilarIds: z
          .array(z.string())
          .meta({ description: 'Advertiser-specified recommendations.' })
          .exactOptional(),
        displayAdsTitle: z
          .string()
          .meta({ description: 'Title of an item for dynamic remarketing campaigns.' })
          .exactOptional(),
        displayAdsValue: z
          .number()
          .meta({ description: 'Offer margin for dynamic remarketing campaigns.' })
          .exactOptional(),
        energyEfficiencyClass: z
          .string()
          .meta({
            description:
              'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
          })
          .exactOptional(),
        expirationDate: z
          .string()
          .meta({
            description:
              'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
          })
          .exactOptional(),
        gender: z
          .string()
          .meta({
            description:
              'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
          })
          .exactOptional(),
        googleProductCategory: z
          .string()
          .meta({
            description:
              "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
          })
          .exactOptional(),
        gtin: z
          .string()
          .meta({ description: 'Global Trade Item Number (GTIN) of the item.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
          })
          .exactOptional(),
        identifierExists: z
          .boolean()
          .meta({
            description:
              'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
          })
          .exactOptional(),
        imageLink: z.string().meta({ description: 'URL of an image of the item.' }).exactOptional(),
        installment: InstallmentSchema.exactOptional(),
        isBundle: z
          .boolean()
          .meta({
            description:
              'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
          })
          .exactOptional(),
        itemGroupId: z
          .string()
          .meta({ description: 'Shared identifier for all variants of the same product.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
          })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: "URL directly linking to your item's page on your website." })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.exactOptional(),
        material: z
          .string()
          .meta({ description: 'The material of which the item is made.' })
          .exactOptional(),
        maxEnergyEfficiencyClass: z
          .string()
          .meta({
            description:
              'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
          })
          .exactOptional(),
        maxHandlingTime: z
          .string()
          .meta({ description: 'Maximal product handling time (in business days).' })
          .exactOptional(),
        minEnergyEfficiencyClass: z
          .string()
          .meta({
            description:
              'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
          })
          .exactOptional(),
        minHandlingTime: z
          .string()
          .meta({ description: 'Minimal product handling time (in business days).' })
          .exactOptional(),
        mobileLink: z
          .string()
          .meta({
            description: "URL for the mobile-optimized version of your item's landing page.",
          })
          .exactOptional(),
        mpn: z
          .string()
          .meta({ description: 'Manufacturer Part Number (MPN) of the item.' })
          .exactOptional(),
        multipack: z
          .string()
          .meta({
            description: 'The number of identical products in a merchant-defined multipack.',
          })
          .exactOptional(),
        offerId: z
          .string()
          .meta({
            description:
              'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
          })
          .exactOptional(),
        onlineOnly: z.boolean().meta({ description: 'Deprecated.' }).exactOptional(),
        pattern: z
          .string()
          .meta({ description: "The item's pattern (e.g. polka dots)." })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        productType: z
          .string()
          .meta({
            description: 'Your category of the item (formatted as in products data specification).',
          })
          .exactOptional(),
        promotionIds: z
          .array(z.string())
          .meta({ description: 'The unique ID of a promotion.' })
          .exactOptional(),
        salePrice: PriceSchema.exactOptional(),
        salePriceEffectiveDate: z
          .string()
          .meta({
            description:
              'Date range during which the item is on sale (see products data specification ).',
          })
          .exactOptional(),
        sellOnGoogleQuantity: z
          .string()
          .meta({
            description:
              'The quantity of the product that is available for selling on Google. Supported only for online products.',
          })
          .exactOptional(),
        shipping: z
          .array(ProductShippingSchema)
          .meta({ description: 'Shipping rules.' })
          .exactOptional(),
        shippingHeight: ProductShippingDimensionSchema.exactOptional(),
        shippingLabel: z
          .string()
          .meta({
            description:
              'The shipping label of the product, used to group product in account-level shipping rules.',
          })
          .exactOptional(),
        shippingLength: ProductShippingDimensionSchema.exactOptional(),
        shippingWeight: ProductShippingWeightSchema.exactOptional(),
        shippingWidth: ProductShippingDimensionSchema.exactOptional(),
        sizeSystem: z
          .string()
          .meta({
            description:
              'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
          })
          .exactOptional(),
        sizeType: z
          .string()
          .meta({
            description:
              'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
          })
          .exactOptional(),
        sizes: z
          .array(z.string())
          .meta({
            description:
              'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
          })
          .exactOptional(),
        targetCountry: z
          .string()
          .meta({ description: 'Required. The CLDR territory code for the item.' })
          .exactOptional(),
        taxes: z.array(ProductTaxSchema).meta({ description: 'Tax information.' }).exactOptional(),
        title: z.string().meta({ description: 'Title of the item.' }).exactOptional(),
        unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.exactOptional(),
        unitPricingMeasure: ProductUnitPricingMeasureSchema.exactOptional(),
        validatedDestinations: z
          .array(z.string())
          .meta({
            description:
              'Deprecated. The read-only list of intended destinations which passed validation.',
          })
          .exactOptional(),
        warnings: z.array(ErrorSchema).meta({ description: 'Read-only warnings.' }).exactOptional(),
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
      z.object({
        merchantId: z.string(),
        productId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        productId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAttributes: z.stringbool().exactOptional(),
        includeInvalidInsertedItems: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        productId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAttributes: z.stringbool().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        accountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        postalCodeGroups: z
          .array(PostalCodeGroupSchema)
          .meta({
            description:
              'A list of postal code groups that can be referred to in `services`. Optional.',
          })
          .exactOptional(),
        services: z
          .array(ServiceSchema)
          .meta({ description: "The target account's list of services. Optional." })
          .exactOptional(),
        warehouses: z
          .array(WarehouseSchema)
          .meta({
            description: 'Optional. A list of warehouses which can be referred to in `services`.',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z
          .string()
          .meta({
            description:
              'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
          })
          .exactOptional(),
        templateName: z
          .string()
          .meta({
            description:
              'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
          })
          .exactOptional(),
        testOrder: TestOrderSchema.exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        merchantId: z.string(),
        orderId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
          })
          .exactOptional(),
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
      z.object({
        merchantId: z.string(),
        templateName: z.enum(['TEMPLATE1', 'TEMPLATE2', 'TEMPLATE1A', 'TEMPLATE1B', 'TEMPLATE3']),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema),
}
