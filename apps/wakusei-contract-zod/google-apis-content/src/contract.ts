import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountAdsLinkSchema,
  AccountAutomaticImprovementsSchema,
  AccountBusinessInformationSchema,
  AccountConversionSettingsSchema,
  AccountCredentialsSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountLabelSchema,
  AccountReturnCarrierSchema,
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
  AccountsListLinksResponseSchema,
  AccountsListResponseSchema,
  AccountsUpdateLabelsResponseSchema,
  AccountstatusesCustomBatchRequestEntrySchema,
  AccountstatusesCustomBatchResponseSchema,
  AccountstatusesListResponseSchema,
  AccounttaxCustomBatchRequestEntrySchema,
  AccounttaxCustomBatchResponseSchema,
  AccounttaxListResponseSchema,
  BuyOnGoogleProgramStatusSchema,
  CaptureOrderResponseSchema,
  CollectionFeaturedProductSchema,
  CollectionSchema,
  CollectionStatusSchema,
  ConversionSourceSchema,
  CssSchema,
  CustomAttributeSchema,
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
  DateTimeSchema,
  ECommercePlatformLinkInfoSchema,
  FreeListingsProgramStatusSchema,
  GenerateRecommendationsResponseSchema,
  GoogleAnalyticsLinkSchema,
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
  ListAccountLabelsResponseSchema,
  ListAccountReturnCarrierResponseSchema,
  ListCollectionStatusesResponseSchema,
  ListCollectionsResponseSchema,
  ListConversionSourcesResponseSchema,
  ListCssesResponseSchema,
  ListMethodQuotasResponseSchema,
  ListRegionsResponseSchema,
  ListRepricingProductReportsResponseSchema,
  ListRepricingRuleReportsResponseSchema,
  ListRepricingRulesResponseSchema,
  ListReturnPolicyOnlineResponseSchema,
  LocalInventorySchema,
  LocalinventoryCustomBatchRequestEntrySchema,
  LocalinventoryCustomBatchResponseSchema,
  LoyaltyPointsSchema,
  MerchantCenterDestinationSchema,
  MerchantOrderReturnSchema,
  MonetaryAmountSchema,
  OrderMerchantProvidedAnnotationSchema,
  OrderSchema,
  OrderShipmentLineItemShipmentSchema,
  OrderTrackingSignalLineItemDetailsSchema,
  OrderTrackingSignalSchema,
  OrderTrackingSignalShipmentLineItemMappingSchema,
  OrderTrackingSignalShippingInfoSchema,
  OrderinvoicesCreateChargeInvoiceResponseSchema,
  OrderinvoicesCreateRefundInvoiceResponseSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
  OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
  OrderreportsListDisbursementsResponseSchema,
  OrderreportsListTransactionsResponseSchema,
  OrderreturnsAcknowledgeResponseSchema,
  OrderreturnsCreateOrderReturnResponseSchema,
  OrderreturnsLineItemSchema,
  OrderreturnsListResponseSchema,
  OrderreturnsProcessResponseSchema,
  OrderreturnsRefundOperationSchema,
  OrderreturnsReturnItemSchema,
  OrdersAcknowledgeResponseSchema,
  OrdersAdvanceTestOrderResponseSchema,
  OrdersCancelLineItemResponseSchema,
  OrdersCancelResponseSchema,
  OrdersCancelTestOrderByCustomerResponseSchema,
  OrdersCreateTestOrderResponseSchema,
  OrdersCreateTestReturnResponseSchema,
  OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema,
  OrdersCustomBatchRequestEntryRefundItemItemSchema,
  OrdersCustomBatchRequestEntryRefundItemShippingSchema,
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
  OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
  OrdersGetByMerchantOrderIdResponseSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundItemResponseSchema,
  OrdersRefundOrderResponseSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnRefundLineItemResponseSchema,
  OrdersSetLineItemMetadataResponseSchema,
  OrdersShipLineItemsResponseSchema,
  OrdersUpdateLineItemShippingDetailsResponseSchema,
  OrdersUpdateMerchantOrderIdResponseSchema,
  OrdersUpdateShipmentResponseSchema,
  PaymentServiceProviderLinkInfoSchema,
  PosCustomBatchRequestEntrySchema,
  PosCustomBatchResponseSchema,
  PosInventoryResponseSchema,
  PosListResponseSchema,
  PosSaleResponseSchema,
  PosStoreSchema,
  PostalCodeGroupSchema,
  PriceAmountSchema,
  PriceSchema,
  ProductDeliveryTimeAreaDeliveryTimeSchema,
  ProductDeliveryTimeSchema,
  ProductDimensionSchema,
  ProductIdSchema,
  ProductProductDetailSchema,
  ProductSchema,
  ProductShippingDimensionSchema,
  ProductShippingSchema,
  ProductShippingWeightSchema,
  ProductStatusSchema,
  ProductSubscriptionCostSchema,
  ProductTaxSchema,
  ProductUnitPricingBaseMeasureSchema,
  ProductUnitPricingMeasureSchema,
  ProductWeightSchema,
  ProductsCustomBatchRequestEntrySchema,
  ProductsCustomBatchResponseSchema,
  ProductsListResponseSchema,
  ProductstatusesCustomBatchRequestEntrySchema,
  ProductstatusesCustomBatchResponseSchema,
  ProductstatusesListResponseSchema,
  PromotionPromotionStatusSchema,
  PromotionSchema,
  PubsubNotificationSettingsSchema,
  RegionGeoTargetAreaSchema,
  RegionPostalCodeAreaSchema,
  RegionSchema,
  RegionalInventorySchema,
  RegionalinventoryCustomBatchRequestEntrySchema,
  RegionalinventoryCustomBatchResponseSchema,
  RepricingRuleCostOfGoodsSaleRuleSchema,
  RepricingRuleEffectiveTimeSchema,
  RepricingRuleEligibleOfferMatcherSchema,
  RepricingRuleRestrictionSchema,
  RepricingRuleSchema,
  RepricingRuleStatsBasedRuleSchema,
  RequestPhoneVerificationResponseSchema,
  ReturnAddressAddressSchema,
  ReturnAddressSchema,
  ReturnPolicyOnlinePolicySchema,
  ReturnPolicyOnlineRestockingFeeSchema,
  ReturnPolicyOnlineReturnReasonCategoryInfoSchema,
  ReturnPolicyOnlineSchema,
  ReturnPolicyPolicySchema,
  ReturnPolicySchema,
  ReturnPolicySeasonalOverrideSchema,
  ReturnShippingLabelSchema,
  ReturnaddressCustomBatchRequestEntrySchema,
  ReturnaddressCustomBatchResponseSchema,
  ReturnaddressListResponseSchema,
  ReturnpolicyCustomBatchRequestEntrySchema,
  ReturnpolicyCustomBatchResponseSchema,
  ReturnpolicyListResponseSchema,
  SearchResponseSchema,
  ServiceSchema,
  SettlementReportSchema,
  SettlementreportsListResponseSchema,
  SettlementtransactionsListResponseSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  ShipmentInvoiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsCustomBatchRequestEntrySchema,
  ShippingsettingsCustomBatchResponseSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
  ShoppingAdsProgramStatusSchema,
  TestOrderSchema,
  TimePeriodSchema,
  VerifyPhoneNumberResponseSchema,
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
        entries: z
          .array(AccountsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(AccountsCustomBatchResponseSchema),
  postAccountsAccountIdCredentials: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/credentials',
      tags: ['accounts'],
      description:
        'Uploads credentials for the Merchant Center account. If credentials already exist for this Merchant Center account and purpose, this method updates them.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        accessToken: z.string().meta({ description: 'An OAuth access token.' }).exactOptional(),
        expiresIn: z
          .string()
          .meta({
            description:
              'The amount of time, in seconds, after which the access token is no longer valid.',
          })
          .exactOptional(),
        purpose: z
          .enum([
            'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED',
            'SHOPIFY_ORDER_MANAGEMENT',
            'SHOPIFY_INTEGRATION',
          ])
          .meta({ description: 'Indicates to Google how Google should use these OAuth tokens.' })
          .exactOptional(),
      }),
    )
    .output(AccountCredentialsSchema),
  getAccountsAccountIdLabels: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/labels',
      tags: ['accounts'],
      description: 'Lists the labels assigned to an account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountLabelsResponseSchema),
  postAccountsAccountIdLabels: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/labels',
      tags: ['accounts'],
      description: 'Creates a new label, not assigned to any account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        description: z
          .string()
          .meta({ description: 'The description of this label.' })
          .exactOptional(),
        labelId: z
          .string()
          .meta({ description: 'Output only. The ID of the label.', readOnly: true })
          .exactOptional(),
        labelType: z
          .enum(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC'])
          .meta({ description: 'Output only. The type of this label.', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'The display name of this label.' }).exactOptional(),
      }),
    )
    .output(AccountLabelSchema),
  deleteAccountsAccountIdLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/labels/{labelId}',
      tags: ['accounts'],
      description: 'Deletes a label and removes it from all accounts to which it was assigned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        accountId: z.string(),
        labelId: z.string(),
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
    ),
  patchAccountsAccountIdLabelsLabelId: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{accountId}/labels/{labelId}',
      tags: ['accounts'],
      description: 'Updates a label.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        accountId: z.string(),
        labelId: z.string(),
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
        description: z
          .string()
          .meta({ description: 'The description of this label.' })
          .exactOptional(),
        labelType: z
          .enum(['LABEL_TYPE_UNSPECIFIED', 'MANUAL', 'AUTOMATIC'])
          .meta({ description: 'Output only. The type of this label.', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'The display name of this label.' }).exactOptional(),
      }),
    )
    .output(AccountLabelSchema),
  getAccountsAccountIdReturncarrier: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/returncarrier',
      tags: ['accounts'],
      description: 'Lists available return carriers in the merchant account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
    .output(ListAccountReturnCarrierResponseSchema),
  postAccountsAccountIdReturncarrier: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/returncarrier',
      tags: ['accounts'],
      description: 'Links return carrier to a merchant account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        carrierAccountId: z
          .string()
          .meta({
            description:
              'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
            readOnly: true,
          })
          .exactOptional(),
        carrierAccountName: z
          .string()
          .meta({ description: 'Name of the carrier account.' })
          .exactOptional(),
        carrierAccountNumber: z
          .string()
          .meta({ description: 'Number of the carrier account.' })
          .exactOptional(),
        carrierCode: z
          .enum(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS'])
          .meta({ description: 'The carrier code enum. Accepts the values FEDEX or UPS.' })
          .exactOptional(),
      }),
    )
    .output(AccountReturnCarrierSchema),
  deleteAccountsAccountIdReturncarrierCarrierAccountId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/returncarrier/{carrierAccountId}',
      tags: ['accounts'],
      description: 'Delete a return carrier in the merchant account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        accountId: z.string(),
        carrierAccountId: z.string(),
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
    ),
  patchAccountsAccountIdReturncarrierCarrierAccountId: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{accountId}/returncarrier/{carrierAccountId}',
      tags: ['accounts'],
      description: 'Updates a return carrier in the merchant account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        accountId: z.string(),
        carrierAccountId: z.string(),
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
        carrierAccountName: z
          .string()
          .meta({ description: 'Name of the carrier account.' })
          .exactOptional(),
        carrierAccountNumber: z
          .string()
          .meta({ description: 'Number of the carrier account.' })
          .exactOptional(),
        carrierCode: z
          .enum(['CARRIER_CODE_UNSPECIFIED', 'FEDEX', 'UPS'])
          .meta({ description: 'The carrier code enum. Accepts the values FEDEX or UPS.' })
          .exactOptional(),
      }),
    )
    .output(AccountReturnCarrierSchema),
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
  postLocalinventoryBatch: oc
    .route({
      method: 'POST',
      path: '/localinventory/batch',
      tags: ['localinventory'],
      description: 'Updates local inventory for multiple products or stores in a single request.',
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
          .array(LocalinventoryCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(LocalinventoryCustomBatchResponseSchema),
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
        entries: z
          .array(ProductstatusesCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(ProductstatusesCustomBatchResponseSchema),
  postRegionalinventoryBatch: oc
    .route({
      method: 'POST',
      path: '/regionalinventory/batch',
      tags: ['regionalinventory'],
      description:
        'Updates regional inventory for multiple products or regions in a single request.',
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
          .array(RegionalinventoryCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(RegionalinventoryCustomBatchResponseSchema),
  postReturnaddressBatch: oc
    .route({
      method: 'POST',
      path: '/returnaddress/batch',
      tags: ['returnaddress'],
      description: 'Batches multiple return address related calls in a single request.',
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
          .array(ReturnaddressCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(ReturnaddressCustomBatchResponseSchema),
  postReturnpolicyBatch: oc
    .route({
      method: 'POST',
      path: '/returnpolicy/batch',
      tags: ['returnpolicy'],
      description: 'Batches multiple return policy related calls in a single request.',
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
          .array(ReturnpolicyCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(ReturnpolicyCustomBatchResponseSchema),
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
        entries: z
          .array(ShippingsettingsCustomBatchRequestEntrySchema)
          .meta({ description: 'The request entries to be processed in the batch.' })
          .exactOptional(),
      }),
    )
    .output(ShippingsettingsCustomBatchResponseSchema),
  getCssGroupIdCsses: oc
    .route({
      method: 'GET',
      path: '/{cssGroupId}/csses',
      tags: ['csses'],
      description: 'Lists CSS domains affiliated with a CSS group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        cssGroupId: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCssesResponseSchema),
  getCssGroupIdCssesCssDomainId: oc
    .route({
      method: 'GET',
      path: '/{cssGroupId}/csses/{cssDomainId}',
      tags: ['csses'],
      description: 'Retrieves a single CSS domain by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        cssGroupId: z.string(),
        cssDomainId: z.string(),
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
    .output(CssSchema),
  postCssGroupIdCssesCssDomainIdUpdatelabels: oc
    .route({
      method: 'POST',
      path: '/{cssGroupId}/csses/{cssDomainId}/updatelabels',
      tags: ['csses'],
      description: 'Updates labels that are assigned to a CSS domain by its CSS group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        cssGroupId: z.string(),
        cssDomainId: z.string(),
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
        labelIds: z
          .array(z.string())
          .meta({ description: 'The list of label IDs.' })
          .exactOptional(),
      }),
    )
    .output(CssSchema),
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
        label: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['MERCHANT', 'CSS']).exactOptional(),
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
        accountManagement: z
          .string()
          .meta({
            description:
              'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
            readOnly: true,
          })
          .exactOptional(),
        adsLinks: z
          .array(AccountAdsLinkSchema)
          .meta({
            description:
              'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
          })
          .exactOptional(),
        adultContent: z
          .boolean()
          .meta({ description: 'Indicates whether the merchant sells adult content.' })
          .exactOptional(),
        automaticImprovements: AccountAutomaticImprovementsSchema.exactOptional(),
        automaticLabelIds: z
          .array(z.string())
          .meta({
            description:
              'Automatically created label IDs that are assigned to the account by CSS Center.',
          })
          .exactOptional(),
        businessInformation: AccountBusinessInformationSchema.exactOptional(),
        conversionSettings: AccountConversionSettingsSchema.exactOptional(),
        cssId: z
          .string()
          .meta({ description: 'ID of CSS the account belongs to.' })
          .exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Required. 64-bit Merchant Center account ID.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
          })
          .exactOptional(),
        labelIds: z
          .array(z.string())
          .meta({
            description: 'Manually created label IDs that are assigned to the account by CSS.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. Display name for the account.' })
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
              'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        view: z.enum(['MERCHANT', 'CSS']).exactOptional(),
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
        accountManagement: z
          .string()
          .meta({
            description:
              'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
            readOnly: true,
          })
          .exactOptional(),
        adsLinks: z
          .array(AccountAdsLinkSchema)
          .meta({
            description:
              'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
          })
          .exactOptional(),
        adultContent: z
          .boolean()
          .meta({ description: 'Indicates whether the merchant sells adult content.' })
          .exactOptional(),
        automaticImprovements: AccountAutomaticImprovementsSchema.exactOptional(),
        automaticLabelIds: z
          .array(z.string())
          .meta({
            description:
              'Automatically created label IDs that are assigned to the account by CSS Center.',
          })
          .exactOptional(),
        businessInformation: AccountBusinessInformationSchema.exactOptional(),
        conversionSettings: AccountConversionSettingsSchema.exactOptional(),
        cssId: z
          .string()
          .meta({ description: 'ID of CSS the account belongs to.' })
          .exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Required. 64-bit Merchant Center account ID.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
          })
          .exactOptional(),
        labelIds: z
          .array(z.string())
          .meta({
            description: 'Manually created label IDs that are assigned to the account by CSS.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. Display name for the account.' })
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
              'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        force: z.stringbool().exactOptional(),
      }),
    ),
  postMerchantIdAccountsAccountIdClaimwebsite: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts/{accountId}/claimwebsite',
      tags: ['accounts'],
      description:
        "Claims the website of a Merchant Center sub-account. Merchant accounts with approved third-party CSSs aren't required to claim a website.",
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
        eCommercePlatformLinkInfo: ECommercePlatformLinkInfoSchema.exactOptional(),
        linkType: z
          .string()
          .meta({
            description:
              'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
          })
          .exactOptional(),
        linkedAccountId: z
          .string()
          .meta({ description: 'The ID of the linked account.' })
          .exactOptional(),
        paymentServiceProviderLinkInfo: PaymentServiceProviderLinkInfoSchema.exactOptional(),
        services: z
          .array(z.string())
          .meta({
            description:
              ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
          })
          .exactOptional(),
      }),
    )
    .output(AccountsLinkResponseSchema),
  getMerchantIdAccountsAccountIdListlinks: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/accounts/{accountId}/listlinks',
      tags: ['accounts'],
      description: 'Returns the list of accounts linked to your Merchant Center account.',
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
    .output(AccountsListLinksResponseSchema),
  postMerchantIdAccountsAccountIdRequestphoneverification: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts/{accountId}/requestphoneverification',
      tags: ['accounts'],
      description: 'Request verification code to start phone verification.',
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
        languageCode: z
          .string()
          .meta({
            description:
              'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({ description: 'Phone number to be verified.' })
          .exactOptional(),
        phoneRegionCode: z
          .string()
          .meta({
            description:
              'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
          })
          .exactOptional(),
        phoneVerificationMethod: z
          .enum(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL'])
          .meta({ description: 'Verification method to receive verification code.' })
          .exactOptional(),
      }),
    )
    .output(RequestPhoneVerificationResponseSchema),
  postMerchantIdAccountsAccountIdUpdatelabels: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts/{accountId}/updatelabels',
      tags: ['accounts'],
      description: 'Updates labels that are assigned to the Merchant Center account by CSS user.',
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
        labelIds: z
          .array(z.string())
          .meta({ description: 'The IDs of labels that should be assigned to the account.' })
          .exactOptional(),
      }),
    )
    .output(AccountsUpdateLabelsResponseSchema),
  postMerchantIdAccountsAccountIdVerifyphonenumber: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/accounts/{accountId}/verifyphonenumber',
      tags: ['accounts'],
      description:
        'Validates verification code to verify phone number for the account. If successful this will overwrite the value of `accounts.businessinformation.phoneNumber`. Only verified phone number will replace an existing verified phone number.',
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
        phoneVerificationMethod: z
          .enum(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL'])
          .meta({ description: 'Verification method used to receive verification code.' })
          .exactOptional(),
        verificationCode: z
          .string()
          .meta({
            description: 'The verification code that was sent to the phone number for validation.',
          })
          .exactOptional(),
        verificationId: z
          .string()
          .meta({ description: 'The verification ID returned by `requestphoneverification`.' })
          .exactOptional(),
      }),
    )
    .output(VerifyPhoneNumberResponseSchema),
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
        name: z.string().exactOptional(),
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
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
          })
          .exactOptional(),
        rules: z
          .array(AccountTaxTaxRuleSchema)
          .meta({
            description:
              'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountTaxSchema),
  getMerchantIdBuyongoogleprogramsRegionCode: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/buyongoogleprograms/{regionCode}',
      tags: ['buyongoogleprograms'],
      description: 'Retrieves a status of the BoG program for your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionCode: z.string(),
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
    .output(BuyOnGoogleProgramStatusSchema),
  patchMerchantIdBuyongoogleprogramsRegionCode: oc
    .route({
      method: 'PATCH',
      path: '/{merchantId}/buyongoogleprograms/{regionCode}',
      tags: ['buyongoogleprograms'],
      description: 'Updates the status of the BoG program for your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionCode: z.string(),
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
        updateMask: z.string().exactOptional(),
        businessModel: z
          .array(
            z.enum(['BUSINESS_MODEL_UNSPECIFIED', 'MANUFACTURER', 'IMPORTER', 'RESELLER', 'OTHER']),
          )
          .meta({ description: 'The business models in which merchant participates.' })
          .exactOptional(),
        customerServicePendingEmail: z
          .string()
          .meta({
            description:
              'The customer service pending email. After verification this field becomes empty.',
          })
          .exactOptional(),
        customerServicePendingPhoneNumber: z
          .string()
          .meta({
            description:
              'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
          })
          .exactOptional(),
        customerServicePendingPhoneRegionCode: z
          .string()
          .meta({
            description:
              'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
          })
          .exactOptional(),
        customerServiceVerifiedEmail: z
          .string()
          .meta({
            description: 'Output only. The customer service verified email.',
            readOnly: true,
          })
          .exactOptional(),
        customerServiceVerifiedPhoneNumber: z
          .string()
          .meta({
            description:
              'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
            readOnly: true,
          })
          .exactOptional(),
        customerServiceVerifiedPhoneRegionCode: z
          .string()
          .meta({
            description:
              'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
            readOnly: true,
          })
          .exactOptional(),
        onlineSalesChannel: z
          .enum([
            'ONLINE_SALES_CHANNEL_UNSPECIFIED',
            'GOOGLE_EXCLUSIVE',
            'GOOGLE_AND_OTHER_WEBSITES',
          ])
          .meta({ description: 'The channels through which the merchant is selling.' })
          .exactOptional(),
        participationStage: z
          .enum([
            'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
            'NOT_ELIGIBLE',
            'ELIGIBLE',
            'ONBOARDING',
            'ELIGIBLE_FOR_REVIEW',
            'PENDING_REVIEW',
            'REVIEW_DISAPPROVED',
            'ACTIVE',
            'PAUSED',
          ])
          .meta({
            description: 'Output only. The current participation stage for the program.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(BuyOnGoogleProgramStatusSchema),
  postMerchantIdBuyongoogleprogramsRegionCodeActivate: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/buyongoogleprograms/{regionCode}/activate',
      tags: ['buyongoogleprograms'],
      description:
        'Reactivates the BoG program in your Merchant Center account. Moves the program to the active state when allowed, for example, when paused. This method is only available to selected merchants.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionCode: z.string(),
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
    ),
  postMerchantIdBuyongoogleprogramsRegionCodeOnboard: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/buyongoogleprograms/{regionCode}/onboard',
      tags: ['buyongoogleprograms'],
      description:
        'Onboards the BoG program in your Merchant Center account. By using this method, you agree to the [Terms of Service](https://merchants.google.com/mc/termsofservice/transactions/US/latest). Calling this method is only possible if the authenticated account is the same as the merchant id in the request. Calling this method multiple times will only accept Terms of Service if the latest version is not currently signed.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionCode: z.string(),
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
        customerServiceEmail: z
          .string()
          .meta({ description: 'The customer service email.' })
          .exactOptional(),
      }),
    ),
  postMerchantIdBuyongoogleprogramsRegionCodePause: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/buyongoogleprograms/{regionCode}/pause',
      tags: ['buyongoogleprograms'],
      description:
        'Pauses the BoG program in your Merchant Center account. This method is only available to selected merchants.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionCode: z.string(),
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
    ),
  postMerchantIdBuyongoogleprogramsRegionCodeRequestreview: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/buyongoogleprograms/{regionCode}/requestreview',
      tags: ['buyongoogleprograms'],
      description:
        'Requests review and then activates the BoG program in your Merchant Center account for the first time. Moves the program to the REVIEW_PENDING state. This method is only available to selected merchants.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionCode: z.string(),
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
    ),
  getMerchantIdCollections: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/collections',
      tags: ['collections'],
      description:
        'Lists the collections in your Merchant Center account. The response might contain fewer items than specified by page_size. Rely on next_page_token to determine if there are more items to be requested.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCollectionsResponseSchema),
  postMerchantIdCollections: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/collections',
      tags: ['collections'],
      description:
        'Uploads a collection to your Merchant Center account. If a collection with the same collectionId already exists, this method updates that entry. In each update, the collection is completely replaced by the fields in the body of the update request.',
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
        customLabel0: z
          .string()
          .meta({
            description:
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
          })
          .exactOptional(),
        customLabel1: z
          .string()
          .meta({
            description:
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
          })
          .exactOptional(),
        customLabel2: z
          .string()
          .meta({
            description:
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
          })
          .exactOptional(),
        customLabel3: z
          .string()
          .meta({
            description:
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
          })
          .exactOptional(),
        customLabel4: z
          .string()
          .meta({
            description:
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
          })
          .exactOptional(),
        featuredProduct: z
          .array(CollectionFeaturedProductSchema)
          .meta({
            description:
              'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
          })
          .exactOptional(),
        headline: z
          .array(z.string())
          .meta({
            description:
              "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
          })
          .exactOptional(),
        imageLink: z
          .array(z.string())
          .meta({
            description:
              'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
          })
          .exactOptional(),
        link: z
          .string()
          .meta({
            description:
              "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
          })
          .exactOptional(),
        mobileLink: z
          .string()
          .meta({
            description:
              'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
          })
          .exactOptional(),
        productCountry: z
          .string()
          .meta({
            description:
              '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
          })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema),
  getMerchantIdCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/collections/{collectionId}',
      tags: ['collections'],
      description: 'Retrieves a collection from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        collectionId: z.string(),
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
    .output(CollectionSchema),
  deleteMerchantIdCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/collections/{collectionId}',
      tags: ['collections'],
      description: 'Deletes a collection from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        collectionId: z.string(),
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
    ),
  getMerchantIdCollectionstatuses: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/collectionstatuses',
      tags: ['collectionstatuses'],
      description: 'Lists the statuses of the collections in your Merchant Center account.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCollectionStatusesResponseSchema),
  getMerchantIdCollectionstatusesCollectionId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/collectionstatuses/{collectionId}',
      tags: ['collectionstatuses'],
      description: 'Gets the status of a collection from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        collectionId: z.string(),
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
    .output(CollectionStatusSchema),
  getMerchantIdConversionsources: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/conversionsources',
      tags: ['conversionsources'],
      description: 'Retrieves the list of conversion sources the caller has access to.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(ListConversionSourcesResponseSchema),
  postMerchantIdConversionsources: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/conversionsources',
      tags: ['conversionsources'],
      description: 'Creates a new conversion source.',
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
        conversionSourceId: z
          .string()
          .meta({
            description:
              'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
            readOnly: true,
          })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
            readOnly: true,
          })
          .exactOptional(),
        googleAnalyticsLink: GoogleAnalyticsLinkSchema.exactOptional(),
        merchantCenterDestination: MerchantCenterDestinationSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING'])
          .meta({
            description:
              "Output only. Current state of this conversion source. Can't be edited through the API.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ConversionSourceSchema),
  getMerchantIdConversionsourcesConversionSourceId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/conversionsources/{conversionSourceId}',
      tags: ['conversionsources'],
      description: 'Fetches a conversion source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        conversionSourceId: z.string(),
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
    .output(ConversionSourceSchema),
  deleteMerchantIdConversionsourcesConversionSourceId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/conversionsources/{conversionSourceId}',
      tags: ['conversionsources'],
      description:
        'Archives an existing conversion source. It will be recoverable for 30 days. This archiving behavior is not typical in the Content API and unique to this service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        conversionSourceId: z.string(),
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
    ),
  patchMerchantIdConversionsourcesConversionSourceId: oc
    .route({
      method: 'PATCH',
      path: '/{merchantId}/conversionsources/{conversionSourceId}',
      tags: ['conversionsources'],
      description: 'Updates information of an existing conversion source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        conversionSourceId: z.string(),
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
        updateMask: z.string().exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
            readOnly: true,
          })
          .exactOptional(),
        googleAnalyticsLink: GoogleAnalyticsLinkSchema.exactOptional(),
        merchantCenterDestination: MerchantCenterDestinationSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING'])
          .meta({
            description:
              "Output only. Current state of this conversion source. Can't be edited through the API.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ConversionSourceSchema),
  postMerchantIdConversionsourcesConversionSourceIdUndelete: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/conversionsources/{conversionSourceId}:undelete',
      tags: ['conversionsources'],
      description: 'Re-enables an archived conversion source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        conversionSourceId: z.string(),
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
    ),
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
        attributeLanguage: z
          .string()
          .meta({
            description:
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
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
        attributeLanguage: z
          .string()
          .meta({
            description:
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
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
      }),
    ),
  postMerchantIdDatafeedsDatafeedIdFetchNow: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/datafeeds/{datafeedId}/fetchNow',
      tags: ['datafeeds'],
      description:
        'Invokes a fetch for the datafeed in your Merchant Center account. If you need to call this method more than once per day, we recommend you use the [Products service](https://developers.google.com/shopping-content/reference/rest/v2.1/products) to update your product data.',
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
        feedLabel: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(DatafeedStatusSchema),
  getMerchantIdFreelistingsprogram: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/freelistingsprogram',
      tags: ['freelistingsprogram'],
      description:
        'Retrieves the status and review eligibility for the free listing program. Returns errors and warnings if they require action to resolve, will become disapprovals, or impact impressions. Use `accountstatuses` to view all issues for an account.',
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
    .output(FreeListingsProgramStatusSchema),
  postMerchantIdFreelistingsprogramRequestreview: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/freelistingsprogram/requestreview',
      tags: ['freelistingsprogram'],
      description:
        'Requests a review of free listings in a specific region. This method is only available to selected merchants.',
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
        regionCode: z
          .string()
          .meta({
            description:
              'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
          })
          .exactOptional(),
      }),
    ),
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
      description: 'Retrieves the list of accessible Business Profiles.',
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
      description: 'Requests access to a specified Business Profile.',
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
        acknowledged: z.stringbool().exactOptional(),
        createdEndDate: z.string().exactOptional(),
        createdStartDate: z.string().exactOptional(),
        googleOrderIds: z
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
        orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
        pageToken: z.string().exactOptional(),
        shipmentStates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING'])),
          )
          .exactOptional(),
        shipmentStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['NEW', 'IN_PROGRESS', 'PROCESSED'])),
          )
          .exactOptional(),
        shipmentTrackingNumbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        shipmentTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT'])),
          )
          .exactOptional(),
      }),
    )
    .output(OrderreturnsListResponseSchema),
  postMerchantIdOrderreturnsCreateOrderReturn: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderreturns/createOrderReturn',
      tags: ['orderreturns'],
      description: 'Create return in your Merchant Center account.',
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
        lineItems: z
          .array(OrderreturnsLineItemSchema)
          .meta({ description: 'The list of line items to return.' })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        orderId: z.string().meta({ description: 'The ID of the order.' }).exactOptional(),
        returnMethodType: z
          .string()
          .meta({ description: 'The way of the package being returned.' })
          .exactOptional(),
      }),
    )
    .output(OrderreturnsCreateOrderReturnResponseSchema),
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
  postMerchantIdOrderreturnsReturnIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderreturns/{returnId}/acknowledge',
      tags: ['orderreturns'],
      description: 'Acks an order return in your Merchant Center account.',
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
        operationId: z
          .string()
          .meta({
            description:
              '[required] The ID of the operation, unique across all operations for a given order return.',
          })
          .exactOptional(),
      }),
    )
    .output(OrderreturnsAcknowledgeResponseSchema),
  postMerchantIdOrderreturnsReturnIdLabels: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderreturns/{returnId}/labels',
      tags: ['orderreturns'],
      description:
        'Links a return shipping label to a return id. You can only create one return label per return id. Since the label is sent to the buyer, the linked return label cannot be updated or deleted. If you try to create multiple return shipping labels for a single return id, every create request except the first will fail.',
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
        carrier: z.string().meta({ description: 'Name of the carrier.' }).exactOptional(),
        labelUri: z
          .string()
          .meta({ description: 'The URL for the return shipping label in PDF format' })
          .exactOptional(),
        trackingId: z
          .string()
          .meta({ description: 'The tracking id of this return label.' })
          .exactOptional(),
      }),
    )
    .output(ReturnShippingLabelSchema),
  postMerchantIdOrderreturnsReturnIdProcess: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderreturns/{returnId}/process',
      tags: ['orderreturns'],
      description: 'Processes return in your Merchant Center account.',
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
        fullChargeReturnShippingCost: z
          .boolean()
          .meta({ description: 'Option to charge the customer return shipping cost.' })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description:
              '[required] The ID of the operation, unique across all operations for a given order return.',
          })
          .exactOptional(),
        refundShippingFee: OrderreturnsRefundOperationSchema.exactOptional(),
        returnItems: z
          .array(OrderreturnsReturnItemSchema)
          .meta({ description: 'The list of items to return.' })
          .exactOptional(),
      }),
    )
    .output(OrderreturnsProcessResponseSchema),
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
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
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
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
      }),
    )
    .output(OrdersCancelLineItemResponseSchema),
  postMerchantIdOrdersOrderIdCaptureOrder: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/captureOrder',
      tags: ['orders'],
      description:
        "Capture funds from the customer for the current order total. This method should be called after the merchant verifies that they are able and ready to start shipping the order. This method blocks until a response is received from the payment processsor. If this method succeeds, the merchant is guaranteed to receive funds for the order after shipment. If the request fails, it can be retried or the order may be cancelled. This method cannot be called after the entire order is already shipped. A rejected error code is returned when the payment service provider has declined the charge. This indicates a problem between the PSP and either the merchant's or customer's account. Sometimes this error will be resolved by the customer. We recommend retrying these errors once per day or cancelling the order with reason `failedToCaptureFunds` if the items cannot be held.",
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
    .output(CaptureOrderResponseSchema),
  postMerchantIdOrdersOrderIdInStoreRefundLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/inStoreRefundLineItem',
      tags: ['orders'],
      description:
        'Deprecated. Notifies that item return and refund was handled directly by merchant outside of Google payments processing (for example, cash refund done in store). Note: We recommend calling the returnrefundlineitem method to refund in-store returns. We will issue the refund directly to the customer. This helps to prevent possible differences arising between merchant and Google transaction records. We also recommend having the point of sale system communicate with Google to ensure that customers do not receive a double refund by first refunding through Google then through an in-store return.',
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
        priceAmount: PriceSchema.exactOptional(),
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
        taxAmount: PriceSchema.exactOptional(),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema),
  postMerchantIdOrdersOrderIdRefunditem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/refunditem',
      tags: ['orders'],
      description: 'Issues a partial or total refund for items and shipment.',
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
          .array(OrdersCustomBatchRequestEntryRefundItemItemSchema)
          .meta({
            description:
              'The items that are refunded. Either Item or Shipping must be provided in the request.',
          })
          .exactOptional(),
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
              'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
        shipping: OrdersCustomBatchRequestEntryRefundItemShippingSchema.exactOptional(),
      }),
    )
    .output(OrdersRefundItemResponseSchema),
  postMerchantIdOrdersOrderIdRefundorder: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/refundorder',
      tags: ['orders'],
      description: 'Issues a partial or total refund for an order.',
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
        amount: MonetaryAmountSchema.exactOptional(),
        fullRefund: z
          .boolean()
          .meta({
            description:
              "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
          })
          .exactOptional(),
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
              'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
          })
          .exactOptional(),
        reasonText: z
          .string()
          .meta({ description: 'The explanation of the reason.' })
          .exactOptional(),
      }),
    )
    .output(OrdersRefundOrderResponseSchema),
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
  postMerchantIdOrdersOrderIdReturnRefundLineItem: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/returnRefundLineItem',
      tags: ['orders'],
      description:
        'Returns and refunds a line item. Note that this method can only be called on fully shipped orders. The Orderreturns API is the preferred way to handle returns after you receive a return from a customer. You can use Orderreturns.list or Orderreturns.get to search for the return, and then use Orderreturns.processreturn to issue the refund. If the return cannot be found, then we recommend using this API to issue a refund.',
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
        priceAmount: PriceSchema.exactOptional(),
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
        taxAmount: PriceSchema.exactOptional(),
      }),
    )
    .output(OrdersReturnRefundLineItemResponseSchema),
  postMerchantIdOrdersOrderIdSetLineItemMetadata: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orders/{orderId}/setLineItemMetadata',
      tags: ['orders'],
      description:
        'Sets (or overrides if it already exists) merchant provided annotations in the form of key-value pairs. A common use case would be to supply us with additional structured information about a line item that cannot be provided through other methods. Submitted key-value pairs can be retrieved as part of the orders resource.',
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
        shipmentInfos: z
          .array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
          .meta({
            description:
              'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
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
              "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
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
              "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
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
        lastPickupDate: z
          .string()
          .meta({
            description:
              'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
          })
          .exactOptional(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
        readyPickupDate: z
          .string()
          .meta({
            description:
              'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
          })
          .exactOptional(),
        scheduledDeliveryDetails:
          OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.exactOptional(),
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
        undeliveredDate: z
          .string()
          .meta({
            description:
              'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
          })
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
  postMerchantIdOrdertrackingsignals: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/ordertrackingsignals',
      tags: ['ordertrackingsignals'],
      description: 'Creates new order tracking signal.',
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
        customerShippingFee: PriceAmountSchema.exactOptional(),
        deliveryPostalCode: z
          .string()
          .meta({
            description:
              'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
          })
          .exactOptional(),
        deliveryRegionCode: z
          .string()
          .meta({
            description:
              'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
          })
          .exactOptional(),
        lineItems: z
          .array(OrderTrackingSignalLineItemDetailsSchema)
          .meta({ description: 'Information about line items in the order.' })
          .exactOptional(),
        orderCreatedTime: DateTimeSchema.exactOptional(),
        orderId: z
          .string()
          .meta({
            description:
              'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
          })
          .exactOptional(),
        orderTrackingSignalId: z
          .string()
          .meta({
            description: 'Output only. The ID that uniquely identifies this order tracking signal.',
            readOnly: true,
          })
          .exactOptional(),
        shipmentLineItemMapping: z
          .array(OrderTrackingSignalShipmentLineItemMappingSchema)
          .meta({ description: 'The mapping of the line items to the shipment information.' })
          .exactOptional(),
        shippingInfo: z
          .array(OrderTrackingSignalShippingInfoSchema)
          .meta({ description: 'The shipping information for the order.' })
          .exactOptional(),
      }),
    )
    .output(OrderTrackingSignalSchema),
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
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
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
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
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
      }),
    ),
  postMerchantIdProductdeliverytime: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/productdeliverytime',
      tags: ['productdeliverytime'],
      description: 'Creates or updates the delivery time of a product.',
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
        areaDeliveryTimes: z
          .array(ProductDeliveryTimeAreaDeliveryTimeSchema)
          .meta({
            description:
              'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
          })
          .exactOptional(),
        productId: ProductIdSchema.exactOptional(),
      }),
    )
    .output(ProductDeliveryTimeSchema),
  getMerchantIdProductdeliverytimeProductId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/productdeliverytime/{productId}',
      tags: ['productdeliverytime'],
      description: 'Gets `productDeliveryTime` by `productId`.',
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
    .output(ProductDeliveryTimeSchema),
  deleteMerchantIdProductdeliverytimeProductId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/productdeliverytime/{productId}',
      tags: ['productdeliverytime'],
      description: 'Deletes the delivery time of a product.',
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
        feedId: z.string().exactOptional(),
        additionalImageLinks: z
          .array(z.string())
          .meta({ description: 'Additional URLs of images of the item.' })
          .exactOptional(),
        additionalSizeType: z
          .string()
          .meta({
            description:
              'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
          })
          .exactOptional(),
        adsGrouping: z
          .string()
          .meta({
            description:
              'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
          })
          .exactOptional(),
        adsLabels: z
          .array(z.string())
          .meta({ description: 'Similar to ads_grouping, but only works on CPC.' })
          .exactOptional(),
        adsRedirect: z
          .string()
          .meta({
            description:
              'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
          })
          .exactOptional(),
        adult: z
          .boolean()
          .meta({ description: 'Should be set to true if the item is targeted towards adults.' })
          .exactOptional(),
        ageGroup: z.string().meta({ description: 'Target age group of the item.' }).exactOptional(),
        availability: z
          .string()
          .meta({ description: 'Availability status of the item.' })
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
          .meta({ description: 'Condition or state of the item.' })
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
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          })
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
            description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
          })
          .exactOptional(),
        excludedDestinations: z
          .array(z.string())
          .meta({
            description:
              'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
          })
          .exactOptional(),
        expirationDate: z
          .string()
          .meta({
            description:
              'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
          })
          .exactOptional(),
        externalSellerId: z
          .string()
          .meta({
            description:
              "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
          })
          .exactOptional(),
        feedLabel: z
          .string()
          .meta({
            description:
              'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
          })
          .exactOptional(),
        gender: z.string().meta({ description: 'Target gender of the item.' }).exactOptional(),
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
              'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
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
        includedDestinations: z
          .array(z.string())
          .meta({
            description:
              'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
          })
          .exactOptional(),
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
        lifestyleImageLinks: z
          .array(z.string())
          .meta({
            description:
              'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
          })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: "URL directly linking to your item's page on your website." })
          .exactOptional(),
        linkTemplate: z
          .string()
          .meta({ description: 'URL template for merchant hosted local storefront.' })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.exactOptional(),
        material: z
          .string()
          .meta({ description: 'The material of which the item is made.' })
          .exactOptional(),
        maxEnergyEfficiencyClass: z
          .string()
          .meta({
            description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
          })
          .exactOptional(),
        maxHandlingTime: z
          .string()
          .meta({ description: 'Maximal product handling time (in business days).' })
          .exactOptional(),
        minEnergyEfficiencyClass: z
          .string()
          .meta({
            description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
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
        mobileLinkTemplate: z
          .string()
          .meta({
            description:
              'URL template for merchant hosted local storefront optimized for mobile devices.',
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
        pattern: z
          .string()
          .meta({ description: "The item's pattern (for example, polka dots)." })
          .exactOptional(),
        pause: z
          .string()
          .meta({
            description:
              'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
          })
          .exactOptional(),
        pickupMethod: z
          .string()
          .meta({
            description:
              'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
          })
          .exactOptional(),
        pickupSla: z
          .string()
          .meta({
            description:
              'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
          })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        productDetails: z
          .array(ProductProductDetailSchema)
          .meta({ description: 'Technical specification or additional product details.' })
          .exactOptional(),
        productHeight: ProductDimensionSchema.exactOptional(),
        productHighlights: z
          .array(z.string())
          .meta({
            description: 'Bullet points describing the most relevant highlights of a product.',
          })
          .exactOptional(),
        productLength: ProductDimensionSchema.exactOptional(),
        productTypes: z
          .array(z.string())
          .meta({
            description: 'Categories of the item (formatted as in product data specification).',
          })
          .exactOptional(),
        productWeight: ProductWeightSchema.exactOptional(),
        productWidth: ProductDimensionSchema.exactOptional(),
        promotionIds: z
          .array(z.string())
          .meta({ description: 'The unique ID of a promotion.' })
          .exactOptional(),
        salePrice: PriceSchema.exactOptional(),
        salePriceEffectiveDate: z
          .string()
          .meta({
            description:
              'Date range during which the item is on sale (see product data specification ).',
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
        shoppingAdsExcludedCountries: z
          .array(z.string())
          .meta({
            description:
              'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
          })
          .exactOptional(),
        sizeSystem: z
          .string()
          .meta({
            description: 'System in which the size is specified. Recommended for apparel items.',
          })
          .exactOptional(),
        sizeType: z
          .string()
          .meta({ description: 'The cut of the item. Recommended for apparel items.' })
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
              'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
          })
          .exactOptional(),
        subscriptionCost: ProductSubscriptionCostSchema.exactOptional(),
        targetCountry: z
          .string()
          .meta({
            description: "Required. The CLDR territory code for the item's country of sale.",
          })
          .exactOptional(),
        taxCategory: z
          .string()
          .meta({
            description:
              'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
          })
          .exactOptional(),
        taxes: z.array(ProductTaxSchema).meta({ description: 'Tax information.' }).exactOptional(),
        title: z.string().meta({ description: 'Title of the item.' }).exactOptional(),
        transitTimeLabel: z
          .string()
          .meta({
            description:
              'The transit time label of the product, used to group product in account-level transit time tables.',
          })
          .exactOptional(),
        unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.exactOptional(),
        unitPricingMeasure: ProductUnitPricingMeasureSchema.exactOptional(),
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
        feedId: z.string().exactOptional(),
      }),
    ),
  patchMerchantIdProductsProductId: oc
    .route({
      method: 'PATCH',
      path: '/{merchantId}/products/{productId}',
      tags: ['products'],
      description:
        'Updates an existing product in your Merchant Center account. Only updates attributes provided in the request.',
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
        updateMask: z.string().exactOptional(),
        additionalImageLinks: z
          .array(z.string())
          .meta({ description: 'Additional URLs of images of the item.' })
          .exactOptional(),
        additionalSizeType: z
          .string()
          .meta({
            description:
              'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
          })
          .exactOptional(),
        adsGrouping: z
          .string()
          .meta({
            description:
              'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
          })
          .exactOptional(),
        adsLabels: z
          .array(z.string())
          .meta({ description: 'Similar to ads_grouping, but only works on CPC.' })
          .exactOptional(),
        adsRedirect: z
          .string()
          .meta({
            description:
              'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
          })
          .exactOptional(),
        adult: z
          .boolean()
          .meta({ description: 'Should be set to true if the item is targeted towards adults.' })
          .exactOptional(),
        ageGroup: z.string().meta({ description: 'Target age group of the item.' }).exactOptional(),
        availability: z
          .string()
          .meta({ description: 'Availability status of the item.' })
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
          .meta({ description: 'Condition or state of the item.' })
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
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          })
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
            description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
          })
          .exactOptional(),
        excludedDestinations: z
          .array(z.string())
          .meta({
            description:
              'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
          })
          .exactOptional(),
        expirationDate: z
          .string()
          .meta({
            description:
              'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
          })
          .exactOptional(),
        externalSellerId: z
          .string()
          .meta({
            description:
              "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
          })
          .exactOptional(),
        feedLabel: z
          .string()
          .meta({
            description:
              'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
          })
          .exactOptional(),
        gender: z.string().meta({ description: 'Target gender of the item.' }).exactOptional(),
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
              'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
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
        includedDestinations: z
          .array(z.string())
          .meta({
            description:
              'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
          })
          .exactOptional(),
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
        lifestyleImageLinks: z
          .array(z.string())
          .meta({
            description:
              'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
          })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: "URL directly linking to your item's page on your website." })
          .exactOptional(),
        linkTemplate: z
          .string()
          .meta({ description: 'URL template for merchant hosted local storefront.' })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.exactOptional(),
        material: z
          .string()
          .meta({ description: 'The material of which the item is made.' })
          .exactOptional(),
        maxEnergyEfficiencyClass: z
          .string()
          .meta({
            description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
          })
          .exactOptional(),
        maxHandlingTime: z
          .string()
          .meta({ description: 'Maximal product handling time (in business days).' })
          .exactOptional(),
        minEnergyEfficiencyClass: z
          .string()
          .meta({
            description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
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
        mobileLinkTemplate: z
          .string()
          .meta({
            description:
              'URL template for merchant hosted local storefront optimized for mobile devices.',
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
        pattern: z
          .string()
          .meta({ description: "The item's pattern (for example, polka dots)." })
          .exactOptional(),
        pause: z
          .string()
          .meta({
            description:
              'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
          })
          .exactOptional(),
        pickupMethod: z
          .string()
          .meta({
            description:
              'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
          })
          .exactOptional(),
        pickupSla: z
          .string()
          .meta({
            description:
              'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
          })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        productDetails: z
          .array(ProductProductDetailSchema)
          .meta({ description: 'Technical specification or additional product details.' })
          .exactOptional(),
        productHeight: ProductDimensionSchema.exactOptional(),
        productHighlights: z
          .array(z.string())
          .meta({
            description: 'Bullet points describing the most relevant highlights of a product.',
          })
          .exactOptional(),
        productLength: ProductDimensionSchema.exactOptional(),
        productTypes: z
          .array(z.string())
          .meta({
            description: 'Categories of the item (formatted as in product data specification).',
          })
          .exactOptional(),
        productWeight: ProductWeightSchema.exactOptional(),
        productWidth: ProductDimensionSchema.exactOptional(),
        promotionIds: z
          .array(z.string())
          .meta({ description: 'The unique ID of a promotion.' })
          .exactOptional(),
        salePrice: PriceSchema.exactOptional(),
        salePriceEffectiveDate: z
          .string()
          .meta({
            description:
              'Date range during which the item is on sale (see product data specification ).',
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
        shoppingAdsExcludedCountries: z
          .array(z.string())
          .meta({
            description:
              'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
          })
          .exactOptional(),
        sizeSystem: z
          .string()
          .meta({
            description: 'System in which the size is specified. Recommended for apparel items.',
          })
          .exactOptional(),
        sizeType: z
          .string()
          .meta({ description: 'The cut of the item. Recommended for apparel items.' })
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
              'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
          })
          .exactOptional(),
        subscriptionCost: ProductSubscriptionCostSchema.exactOptional(),
        targetCountry: z
          .string()
          .meta({
            description: "Required. The CLDR territory code for the item's country of sale.",
          })
          .exactOptional(),
        taxCategory: z
          .string()
          .meta({
            description:
              'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
          })
          .exactOptional(),
        taxes: z.array(ProductTaxSchema).meta({ description: 'Tax information.' }).exactOptional(),
        title: z.string().meta({ description: 'Title of the item.' }).exactOptional(),
        transitTimeLabel: z
          .string()
          .meta({
            description:
              'The transit time label of the product, used to group product in account-level transit time tables.',
          })
          .exactOptional(),
        unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.exactOptional(),
        unitPricingMeasure: ProductUnitPricingMeasureSchema.exactOptional(),
      }),
    )
    .output(ProductSchema),
  postMerchantIdProductsProductIdLocalinventory: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/products/{productId}/localinventory',
      tags: ['localinventory'],
      description: 'Updates the local inventory of a product in your Merchant Center account.',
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
        availability: z
          .string()
          .meta({
            description:
              'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
          })
          .exactOptional(),
        customAttributes: z
          .array(CustomAttributeSchema)
          .meta({
            description:
              'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
          })
          .exactOptional(),
        instoreProductLocation: z
          .string()
          .meta({ description: 'In-store product location.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
          })
          .exactOptional(),
        pickupMethod: z
          .string()
          .meta({
            description:
              'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
          })
          .exactOptional(),
        pickupSla: z
          .string()
          .meta({
            description:
              'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
          })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        quantity: z
          .uint32()
          .meta({ description: 'Quantity of the product. Must be nonnegative.' })
          .exactOptional(),
        salePrice: PriceSchema.exactOptional(),
        salePriceEffectiveDate: z
          .string()
          .meta({
            description:
              "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
          })
          .exactOptional(),
        storeCode: z
          .string()
          .meta({ description: 'Required. Store code of this local inventory resource.' })
          .exactOptional(),
      }),
    )
    .output(LocalInventorySchema),
  postMerchantIdProductsProductIdRegionalinventory: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/products/{productId}/regionalinventory',
      tags: ['regionalinventory'],
      description:
        'Updates the regional inventory of a product in your Merchant Center account. If a regional inventory with the same region ID already exists, this method updates that entry.',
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
        availability: z
          .string()
          .meta({ description: 'The availability of the product.' })
          .exactOptional(),
        customAttributes: z
          .array(CustomAttributeSchema)
          .meta({
            description:
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
          })
          .exactOptional(),
        price: PriceSchema.exactOptional(),
        regionId: z
          .string()
          .meta({ description: 'The ID uniquely identifying each region.' })
          .exactOptional(),
        salePrice: PriceSchema.exactOptional(),
        salePriceEffectiveDate: z
          .string()
          .meta({
            description:
              "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
          })
          .exactOptional(),
      }),
    )
    .output(RegionalInventorySchema),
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
      }),
    )
    .output(ProductStatusSchema),
  getMerchantIdProductstatusesProductIdRepricingreports: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/productstatuses/{productId}/repricingreports',
      tags: ['productstatuses'],
      description: 'Lists the metrics report for a given Repricing product.',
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
        endDate: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        ruleId: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
      }),
    )
    .output(ListRepricingProductReportsResponseSchema),
  postMerchantIdPromotions: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/promotions',
      tags: ['promotions'],
      description:
        'Inserts a promotion for your Merchant Center account. If the promotion already exists, then it updates the promotion instead. To [end or delete] (https://developers.google.com/shopping-content/guides/promotions#end_a_promotion) a promotion update the time period of the promotion to a time that has already passed.',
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
        brand: z
          .array(z.string())
          .meta({ description: 'Product filter by brand for the promotion.' })
          .exactOptional(),
        brandExclusion: z
          .array(z.string())
          .meta({ description: 'Product filter by brand exclusion for the promotion.' })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({
            description:
              'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
          })
          .exactOptional(),
        couponValueType: z
          .enum([
            'COUPON_VALUE_TYPE_UNSPECIFIED',
            'MONEY_OFF',
            'PERCENT_OFF',
            'BUY_M_GET_N_MONEY_OFF',
            'BUY_M_GET_N_PERCENT_OFF',
            'BUY_M_GET_MONEY_OFF',
            'BUY_M_GET_PERCENT_OFF',
            'FREE_GIFT',
            'FREE_GIFT_WITH_VALUE',
            'FREE_GIFT_WITH_ITEM_ID',
            'FREE_SHIPPING_STANDARD',
            'FREE_SHIPPING_OVERNIGHT',
            'FREE_SHIPPING_TWO_DAY',
          ])
          .meta({ description: 'Required. Coupon value type for the promotion.' })
          .exactOptional(),
        freeGiftDescription: z
          .string()
          .meta({ description: 'Free gift description for the promotion.' })
          .exactOptional(),
        freeGiftItemId: z
          .string()
          .meta({ description: 'Free gift item ID for the promotion.' })
          .exactOptional(),
        freeGiftValue: PriceAmountSchema.exactOptional(),
        genericRedemptionCode: z
          .string()
          .meta({
            description:
              'Generic redemption code for the promotion. To be used with the `offerType` field.',
          })
          .exactOptional(),
        getThisQuantityDiscounted: z
          .int32()
          .meta({ description: 'The number of items discounted in the promotion.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
            readOnly: true,
          })
          .exactOptional(),
        itemGroupId: z
          .array(z.string())
          .meta({ description: 'Product filter by item group ID for the promotion.' })
          .exactOptional(),
        itemGroupIdExclusion: z
          .array(z.string())
          .meta({ description: 'Product filter by item group ID exclusion for the promotion.' })
          .exactOptional(),
        itemId: z
          .array(z.string())
          .meta({ description: 'Product filter by item ID for the promotion.' })
          .exactOptional(),
        itemIdExclusion: z
          .array(z.string())
          .meta({ description: 'Product filter by item ID exclusion for the promotion.' })
          .exactOptional(),
        limitQuantity: z
          .int32()
          .meta({ description: 'Maximum purchase quantity for the promotion.' })
          .exactOptional(),
        limitValue: PriceAmountSchema.exactOptional(),
        longTitle: z
          .string()
          .meta({ description: 'Required. Long title for the promotion.' })
          .exactOptional(),
        minimumPurchaseAmount: PriceAmountSchema.exactOptional(),
        minimumPurchaseQuantity: z
          .int32()
          .meta({ description: 'Minimum purchase quantity for the promotion.' })
          .exactOptional(),
        moneyBudget: PriceAmountSchema.exactOptional(),
        moneyOffAmount: PriceAmountSchema.exactOptional(),
        offerType: z
          .enum(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE'])
          .meta({ description: 'Required. Type of the promotion.' })
          .exactOptional(),
        orderLimit: z
          .int32()
          .meta({ description: 'Order limit for the promotion.' })
          .exactOptional(),
        percentOff: z
          .int32()
          .meta({ description: 'The percentage discount offered in the promotion.' })
          .exactOptional(),
        productApplicability: z
          .enum(['PRODUCT_APPLICABILITY_UNSPECIFIED', 'ALL_PRODUCTS', 'SPECIFIC_PRODUCTS'])
          .meta({
            description:
              'Required. Applicability of the promotion to either all products or only specific products.',
          })
          .exactOptional(),
        productType: z
          .array(z.string())
          .meta({ description: 'Product filter by product type for the promotion.' })
          .exactOptional(),
        productTypeExclusion: z
          .array(z.string())
          .meta({ description: 'Product filter by product type exclusion for the promotion.' })
          .exactOptional(),
        promotionDestinationIds: z
          .array(z.string())
          .meta({ description: 'Destination ID for the promotion.' })
          .exactOptional(),
        promotionDisplayDates: z
          .string()
          .meta({
            description:
              'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
          })
          .exactOptional(),
        promotionDisplayTimePeriod: TimePeriodSchema.exactOptional(),
        promotionEffectiveDates: z
          .string()
          .meta({
            description:
              'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
          })
          .exactOptional(),
        promotionEffectiveTimePeriod: TimePeriodSchema.exactOptional(),
        promotionId: z
          .string()
          .meta({
            description:
              'Required. The user provided promotion ID to uniquely identify the promotion.',
          })
          .exactOptional(),
        promotionStatus: PromotionPromotionStatusSchema.exactOptional(),
        promotionUrl: z
          .string()
          .meta({
            description:
              "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
          })
          .exactOptional(),
        redemptionChannel: z
          .array(z.enum(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE']))
          .meta({
            description:
              'Required. Redemption channel for the promotion. At least one channel is required.',
          })
          .exactOptional(),
        shippingServiceNames: z
          .array(z.string())
          .meta({ description: 'Shipping service names for the promotion.' })
          .exactOptional(),
        storeApplicability: z
          .enum(['STORE_APPLICABILITY_UNSPECIFIED', 'ALL_STORES', 'SPECIFIC_STORES'])
          .meta({
            description:
              'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
          })
          .exactOptional(),
        storeCode: z
          .array(z.string())
          .meta({ description: 'Store codes to include for the promotion.' })
          .exactOptional(),
        storeCodeExclusion: z
          .array(z.string())
          .meta({ description: 'Store codes to exclude for the promotion.' })
          .exactOptional(),
        targetCountry: z
          .string()
          .meta({
            description:
              'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
          })
          .exactOptional(),
      }),
    )
    .output(PromotionSchema),
  getMerchantIdPromotionsId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/promotions/{id}',
      tags: ['promotions'],
      description: 'Retrieves a promotion from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        id: z.string(),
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
    .output(PromotionSchema),
  getMerchantIdPubsubnotificationsettings: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/pubsubnotificationsettings',
      tags: ['pubsubnotificationsettings'],
      description: "Retrieves a Merchant Center account's pubsub notification settings.",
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
    .output(PubsubNotificationSettingsSchema),
  putMerchantIdPubsubnotificationsettings: oc
    .route({
      method: 'PUT',
      path: '/{merchantId}/pubsubnotificationsettings',
      tags: ['pubsubnotificationsettings'],
      description:
        "Register a Merchant Center account for pubsub notifications. Note that cloud topic name shouldn't be provided as part of the request.",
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
        cloudTopicName: z
          .string()
          .meta({ description: 'Cloud pub/sub topic to which notifications are sent (read-only).' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
          })
          .exactOptional(),
        registeredEvents: z
          .array(z.string())
          .meta({
            description: 'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
          })
          .exactOptional(),
      }),
    )
    .output(PubsubNotificationSettingsSchema),
  getMerchantIdQuotas: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/quotas',
      tags: ['quotas'],
      description:
        'Lists the daily call quota and usage per method for your Merchant Center account.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMethodQuotasResponseSchema),
  getMerchantIdRecommendationsGenerate: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/recommendations/generate',
      tags: ['recommendations'],
      description: 'Generates recommendations for a merchant.',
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
        allowedTag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        languageCode: z.string().exactOptional(),
      }),
    )
    .output(GenerateRecommendationsResponseSchema),
  postMerchantIdRecommendationsReportInteraction: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/recommendations/reportInteraction',
      tags: ['recommendations'],
      description: 'Reports an interaction on a recommendation for a merchant.',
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
        interactionType: z
          .enum(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK'])
          .meta({
            description:
              'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
          })
          .exactOptional(),
        responseToken: z
          .string()
          .meta({
            description: 'Required. Token of the response when recommendation was returned.',
          })
          .exactOptional(),
        subtype: z
          .string()
          .meta({
            description:
              'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
          })
          .exactOptional(),
      }),
    ),
  getMerchantIdRegions: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/regions',
      tags: ['regions'],
      description: 'Lists the regions in your Merchant Center account.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRegionsResponseSchema),
  postMerchantIdRegions: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/regions',
      tags: ['regions'],
      description: 'Creates a region definition in your Merchant Center account.',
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
        regionId: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the region.' })
          .exactOptional(),
        geotargetArea: RegionGeoTargetAreaSchema.exactOptional(),
        postalCodeArea: RegionPostalCodeAreaSchema.exactOptional(),
        regionalInventoryEligible: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
            readOnly: true,
          })
          .exactOptional(),
        shippingEligible: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(RegionSchema),
  getMerchantIdRegionsRegionId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/regions/{regionId}',
      tags: ['regions'],
      description: 'Retrieves a region defined in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionId: z.string(),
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
    .output(RegionSchema),
  deleteMerchantIdRegionsRegionId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/regions/{regionId}',
      tags: ['regions'],
      description: 'Deletes a region definition from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionId: z.string(),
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
    ),
  patchMerchantIdRegionsRegionId: oc
    .route({
      method: 'PATCH',
      path: '/{merchantId}/regions/{regionId}',
      tags: ['regions'],
      description: 'Updates a region definition in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        regionId: z.string(),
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
        updateMask: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the region.' })
          .exactOptional(),
        geotargetArea: RegionGeoTargetAreaSchema.exactOptional(),
        postalCodeArea: RegionPostalCodeAreaSchema.exactOptional(),
        regionalInventoryEligible: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
            readOnly: true,
          })
          .exactOptional(),
        shippingEligible: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(RegionSchema),
  postMerchantIdReportsSearch: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/reports/search',
      tags: ['reports'],
      description:
        'Retrieves merchant performance mertrics matching the search query and optionally segmented by selected dimensions.',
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
        pageSize: z
          .int32()
          .meta({
            description:
              'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
          })
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
  getMerchantIdRepricingrules: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/repricingrules',
      tags: ['repricingrules'],
      description: 'Lists the repricing rules in your Merchant Center account.',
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
        countryCode: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRepricingRulesResponseSchema),
  postMerchantIdRepricingrules: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/repricingrules',
      tags: ['repricingrules'],
      description: 'Creates a repricing rule for your Merchant Center account.',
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
        ruleId: z.string().exactOptional(),
        cogsBasedRule: RepricingRuleCostOfGoodsSaleRuleSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
          })
          .exactOptional(),
        effectiveTimePeriod: RepricingRuleEffectiveTimeSchema.exactOptional(),
        eligibleOfferMatcher: RepricingRuleEligibleOfferMatcherSchema.exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
          })
          .exactOptional(),
        paused: z
          .boolean()
          .meta({
            description:
              'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
          })
          .exactOptional(),
        restriction: RepricingRuleRestrictionSchema.exactOptional(),
        statsBasedRule: RepricingRuleStatsBasedRuleSchema.exactOptional(),
        title: z.string().meta({ description: 'The title for the rule.' }).exactOptional(),
        type: z
          .enum([
            'REPRICING_RULE_TYPE_UNSPECIFIED',
            'TYPE_STATS_BASED',
            'TYPE_COGS_BASED',
            'TYPE_SALES_VOLUME_BASED',
            'TYPE_COMPETITIVE_PRICE',
          ])
          .meta({ description: 'Required. Immutable. The type of the rule.' })
          .exactOptional(),
      }),
    )
    .output(RepricingRuleSchema),
  getMerchantIdRepricingrulesRuleId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/repricingrules/{ruleId}',
      tags: ['repricingrules'],
      description: 'Retrieves a repricing rule from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        ruleId: z.string(),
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
    .output(RepricingRuleSchema),
  deleteMerchantIdRepricingrulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/repricingrules/{ruleId}',
      tags: ['repricingrules'],
      description: 'Deletes a repricing rule in your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        ruleId: z.string(),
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
    ),
  patchMerchantIdRepricingrulesRuleId: oc
    .route({
      method: 'PATCH',
      path: '/{merchantId}/repricingrules/{ruleId}',
      tags: ['repricingrules'],
      description:
        'Updates a repricing rule in your Merchant Center account. All mutable fields will be overwritten in each update request. In each update, you must provide all required mutable fields, or an error will be thrown. If you do not provide an optional field in the update request, if that field currently exists, it will be deleted from the rule.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        ruleId: z.string(),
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
        cogsBasedRule: RepricingRuleCostOfGoodsSaleRuleSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
          })
          .exactOptional(),
        effectiveTimePeriod: RepricingRuleEffectiveTimeSchema.exactOptional(),
        eligibleOfferMatcher: RepricingRuleEligibleOfferMatcherSchema.exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
          })
          .exactOptional(),
        paused: z
          .boolean()
          .meta({
            description:
              'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
          })
          .exactOptional(),
        restriction: RepricingRuleRestrictionSchema.exactOptional(),
        statsBasedRule: RepricingRuleStatsBasedRuleSchema.exactOptional(),
        title: z.string().meta({ description: 'The title for the rule.' }).exactOptional(),
        type: z
          .enum([
            'REPRICING_RULE_TYPE_UNSPECIFIED',
            'TYPE_STATS_BASED',
            'TYPE_COGS_BASED',
            'TYPE_SALES_VOLUME_BASED',
            'TYPE_COMPETITIVE_PRICE',
          ])
          .meta({ description: 'Required. Immutable. The type of the rule.' })
          .exactOptional(),
      }),
    )
    .output(RepricingRuleSchema),
  getMerchantIdRepricingrulesRuleIdRepricingreports: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/repricingrules/{ruleId}/repricingreports',
      tags: ['repricingrules'],
      description: 'Lists the metrics report for a given Repricing rule.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        ruleId: z.string(),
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
        endDate: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
      }),
    )
    .output(ListRepricingRuleReportsResponseSchema),
  getMerchantIdReturnaddress: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/returnaddress',
      tags: ['returnaddress'],
      description: 'Lists the return addresses of the Merchant Center account.',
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
        country: z.string().exactOptional(),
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
    .output(ReturnaddressListResponseSchema),
  postMerchantIdReturnaddress: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/returnaddress',
      tags: ['returnaddress'],
      description: 'Inserts a return address for the Merchant Center account.',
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
        address: ReturnAddressAddressSchema.exactOptional(),
        country: z
          .string()
          .meta({
            description: 'Required. The country of sale where the return address is applicable.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'Required. The user-defined label of the return address. For the default address, use the label "default".',
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description: "Required. The merchant's contact phone number regarding the return.",
          })
          .exactOptional(),
        returnAddressId: z
          .string()
          .meta({ description: 'Return address ID generated by Google.' })
          .exactOptional(),
      }),
    )
    .output(ReturnAddressSchema),
  getMerchantIdReturnaddressReturnAddressId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/returnaddress/{returnAddressId}',
      tags: ['returnaddress'],
      description: 'Gets a return address of the Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnAddressId: z.string(),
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
    .output(ReturnAddressSchema),
  deleteMerchantIdReturnaddressReturnAddressId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/returnaddress/{returnAddressId}',
      tags: ['returnaddress'],
      description: 'Deletes a return address for the given Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnAddressId: z.string(),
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
    ),
  getMerchantIdReturnpolicy: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/returnpolicy',
      tags: ['returnpolicy'],
      description: 'Lists the return policies of the Merchant Center account.',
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
    .output(ReturnpolicyListResponseSchema),
  postMerchantIdReturnpolicy: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/returnpolicy',
      tags: ['returnpolicy'],
      description: 'Inserts a return policy for the Merchant Center account.',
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
            description: 'Required. The country of sale where the return policy is applicable.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Required. The name of the policy as shown in Merchant Center.' })
          .exactOptional(),
        nonFreeReturnReasons: z
          .array(z.string())
          .meta({ description: 'Return reasons that will incur return fees.' })
          .exactOptional(),
        policy: ReturnPolicyPolicySchema.exactOptional(),
        returnPolicyId: z
          .string()
          .meta({ description: 'Return policy ID generated by Google.' })
          .exactOptional(),
        returnShippingFee: PriceSchema.exactOptional(),
        seasonalOverrides: z
          .array(ReturnPolicySeasonalOverrideSchema)
          .meta({ description: 'An optional list of seasonal overrides.' })
          .exactOptional(),
      }),
    )
    .output(ReturnPolicySchema),
  getMerchantIdReturnpolicyReturnPolicyId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/returnpolicy/{returnPolicyId}',
      tags: ['returnpolicy'],
      description: 'Gets a return policy of the Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnPolicyId: z.string(),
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
    .output(ReturnPolicySchema),
  deleteMerchantIdReturnpolicyReturnPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/returnpolicy/{returnPolicyId}',
      tags: ['returnpolicy'],
      description: 'Deletes a return policy for the given Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnPolicyId: z.string(),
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
    ),
  getMerchantIdReturnpolicyonline: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/returnpolicyonline',
      tags: ['returnpolicyonline'],
      description: 'Lists all existing return policies.',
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
    .output(ListReturnPolicyOnlineResponseSchema),
  postMerchantIdReturnpolicyonline: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/returnpolicyonline',
      tags: ['returnpolicyonline'],
      description: 'Creates a new return policy.',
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
        countries: z
          .array(z.string())
          .meta({
            description:
              'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
          })
          .exactOptional(),
        itemConditions: z
          .array(z.enum(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED']))
          .meta({
            description:
              'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the policy as shown in Merchant Center.' })
          .exactOptional(),
        policy: ReturnPolicyOnlinePolicySchema.exactOptional(),
        restockingFee: ReturnPolicyOnlineRestockingFeeSchema.exactOptional(),
        returnMethods: z
          .array(z.enum(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK']))
          .meta({
            description:
              'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
          })
          .exactOptional(),
        returnPolicyId: z
          .string()
          .meta({
            description: 'Output only. Return policy ID generated by Google.',
            readOnly: true,
          })
          .exactOptional(),
        returnPolicyUri: z
          .string()
          .meta({
            description:
              'The return policy uri. This can used by Google to do a sanity check for the policy.',
          })
          .exactOptional(),
        returnReasonCategoryInfo: z
          .array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
          .meta({
            description:
              'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
          })
          .exactOptional(),
      }),
    )
    .output(ReturnPolicyOnlineSchema),
  getMerchantIdReturnpolicyonlineReturnPolicyId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/returnpolicyonline/{returnPolicyId}',
      tags: ['returnpolicyonline'],
      description: 'Gets an existing return policy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnPolicyId: z.string(),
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
    .output(ReturnPolicyOnlineSchema),
  deleteMerchantIdReturnpolicyonlineReturnPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/{merchantId}/returnpolicyonline/{returnPolicyId}',
      tags: ['returnpolicyonline'],
      description: 'Deletes an existing return policy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnPolicyId: z.string(),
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
    ),
  patchMerchantIdReturnpolicyonlineReturnPolicyId: oc
    .route({
      method: 'PATCH',
      path: '/{merchantId}/returnpolicyonline/{returnPolicyId}',
      tags: ['returnpolicyonline'],
      description: 'Updates an existing return policy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        returnPolicyId: z.string(),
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
        countries: z
          .array(z.string())
          .meta({
            description:
              'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
          })
          .exactOptional(),
        itemConditions: z
          .array(z.enum(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED']))
          .meta({
            description:
              'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the policy as shown in Merchant Center.' })
          .exactOptional(),
        policy: ReturnPolicyOnlinePolicySchema.exactOptional(),
        restockingFee: ReturnPolicyOnlineRestockingFeeSchema.exactOptional(),
        returnMethods: z
          .array(z.enum(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK']))
          .meta({
            description:
              'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
          })
          .exactOptional(),
        returnPolicyUri: z
          .string()
          .meta({
            description:
              'The return policy uri. This can used by Google to do a sanity check for the policy.',
          })
          .exactOptional(),
        returnReasonCategoryInfo: z
          .array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
          .meta({
            description:
              'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
          })
          .exactOptional(),
      }),
    )
    .output(ReturnPolicyOnlineSchema),
  getMerchantIdSettlementreports: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/settlementreports',
      tags: ['settlementreports'],
      description: 'Retrieves a list of settlement reports from your Merchant Center account.',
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
        transferEndDate: z.string().exactOptional(),
        transferStartDate: z.string().exactOptional(),
      }),
    )
    .output(SettlementreportsListResponseSchema),
  getMerchantIdSettlementreportsSettlementId: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/settlementreports/{settlementId}',
      tags: ['settlementreports'],
      description: 'Retrieves a settlement report from your Merchant Center account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        settlementId: z.string(),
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
    .output(SettlementReportSchema),
  getMerchantIdSettlementreportsSettlementIdTransactions: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/settlementreports/{settlementId}/transactions',
      tags: ['settlementtransactions'],
      description: 'Retrieves a list of transactions for the settlement.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        merchantId: z.string(),
        settlementId: z.string(),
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
        transactionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(SettlementtransactionsListResponseSchema),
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
  getMerchantIdShoppingadsprogram: oc
    .route({
      method: 'GET',
      path: '/{merchantId}/shoppingadsprogram',
      tags: ['shoppingadsprogram'],
      description:
        'Retrieves the status and review eligibility for the Shopping Ads program. Returns errors and warnings if they require action to resolve, will become disapprovals, or impact impressions. Use `accountstatuses` to view all issues for an account.',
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
    .output(ShoppingAdsProgramStatusSchema),
  postMerchantIdShoppingadsprogramRequestreview: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/shoppingadsprogram/requestreview',
      tags: ['shoppingadsprogram'],
      description:
        'Requests a review of Shopping ads in a specific region. This method is only available to selected merchants.',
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
        regionCode: z
          .string()
          .meta({
            description:
              'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
          })
          .exactOptional(),
      }),
    ),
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
              'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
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
        templateName: z.enum([
          'TEMPLATE1',
          'TEMPLATE2',
          'TEMPLATE1A',
          'TEMPLATE1B',
          'TEMPLATE3',
          'TEMPLATE4',
        ]),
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
