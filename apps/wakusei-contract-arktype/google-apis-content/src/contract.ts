import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
        'entries?': type(AccountsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
      type({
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
        'accessToken?': type('string').describe('An OAuth access token.'),
        'expiresIn?': type('string').describe(
          'The amount of time, in seconds, after which the access token is no longer valid.',
        ),
        'purpose?': type(
          "'ACCOUNT_CREDENTIALS_PURPOSE_UNSPECIFIED' | 'SHOPIFY_ORDER_MANAGEMENT' | 'SHOPIFY_INTEGRATION'",
        ).describe('Indicates to Google how Google should use these OAuth tokens.'),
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
      type({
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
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
        'description?': type('string').describe('The description of this label.'),
        'labelId?': type('string').describe('Output only. The ID of the label.'),
        'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'MANUAL' | 'AUTOMATIC'").describe(
          'Output only. The type of this label.',
        ),
        'name?': type('string').describe('The display name of this label.'),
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
      type({
        accountId: type('string'),
        labelId: type('string'),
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
      type({
        accountId: type('string'),
        labelId: type('string'),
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
        'description?': type('string').describe('The description of this label.'),
        'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'MANUAL' | 'AUTOMATIC'").describe(
          'Output only. The type of this label.',
        ),
        'name?': type('string').describe('The display name of this label.'),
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
      type({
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
      type({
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
        'carrierAccountId?': type('string').describe(
          'Output only. Immutable. The Google-provided unique carrier ID, used to update the resource.',
        ),
        'carrierAccountName?': type('string').describe('Name of the carrier account.'),
        'carrierAccountNumber?': type('string').describe('Number of the carrier account.'),
        'carrierCode?': type("'CARRIER_CODE_UNSPECIFIED' | 'FEDEX' | 'UPS'").describe(
          'The carrier code enum. Accepts the values FEDEX or UPS.',
        ),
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
      type({
        accountId: type('string'),
        carrierAccountId: type('string'),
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
      type({
        accountId: type('string'),
        carrierAccountId: type('string'),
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
        'carrierAccountName?': type('string').describe('Name of the carrier account.'),
        'carrierAccountNumber?': type('string').describe('Number of the carrier account.'),
        'carrierCode?': type("'CARRIER_CODE_UNSPECIFIED' | 'FEDEX' | 'UPS'").describe(
          'The carrier code enum. Accepts the values FEDEX or UPS.',
        ),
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
  postLocalinventoryBatch: oc
    .route({
      method: 'POST',
      path: '/localinventory/batch',
      tags: ['localinventory'],
      description: 'Updates local inventory for multiple products or stores in a single request.',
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
        'entries?': type(LocalinventoryCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
        'entries?': type(ProductstatusesCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
        'entries?': type(RegionalinventoryCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
        'entries?': type(ReturnaddressCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
        'entries?': type(ReturnpolicyCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
        'entries?': type(ShippingsettingsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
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
      type({
        cssGroupId: type('string'),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        cssGroupId: type('string'),
        cssDomainId: type('string'),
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
      type({
        cssGroupId: type('string'),
        cssDomainId: type('string'),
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
        'labelIds?': type('string[]').describe('The list of label IDs.'),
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
        'label?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'pageToken?': type('string'),
        'view?': type("'MERCHANT' | 'CSS'"),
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
        'accountManagement?': type('string').describe(
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        ),
        'adsLinks?': type(AccountAdsLinkSchema)
          .array()
          .describe(
            'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'automaticImprovements?': AccountAutomaticImprovementsSchema,
        'automaticLabelIds?': type('string[]').describe(
          'Automatically created label IDs that are assigned to the account by CSS Center.',
        ),
        'businessInformation?': AccountBusinessInformationSchema,
        'conversionSettings?': AccountConversionSettingsSchema,
        'cssId?': type('string').describe('ID of CSS the account belongs to.'),
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema,
        'id?': type('string').describe('Required. 64-bit Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
        ),
        'labelIds?': type('string[]').describe(
          'Manually created label IDs that are assigned to the account by CSS.',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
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
            'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        'view?': type("'MERCHANT' | 'CSS'"),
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
        'accountManagement?': type('string').describe(
          'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
        ),
        'adsLinks?': type(AccountAdsLinkSchema)
          .array()
          .describe(
            'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
          ),
        'adultContent?': type('boolean').describe(
          'Indicates whether the merchant sells adult content.',
        ),
        'automaticImprovements?': AccountAutomaticImprovementsSchema,
        'automaticLabelIds?': type('string[]').describe(
          'Automatically created label IDs that are assigned to the account by CSS Center.',
        ),
        'businessInformation?': AccountBusinessInformationSchema,
        'conversionSettings?': AccountConversionSettingsSchema,
        'cssId?': type('string').describe('ID of CSS the account belongs to.'),
        'googleMyBusinessLink?': AccountGoogleMyBusinessLinkSchema,
        'id?': type('string').describe('Required. 64-bit Merchant Center account ID.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
        ),
        'labelIds?': type('string[]').describe(
          'Manually created label IDs that are assigned to the account by CSS.',
        ),
        'name?': type('string').describe('Required. Display name for the account.'),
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
            'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
      description:
        "Claims the website of a Merchant Center sub-account. Merchant accounts with approved third-party CSSs aren't required to claim a website.",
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
        'eCommercePlatformLinkInfo?': ECommercePlatformLinkInfoSchema,
        'linkType?': type('string').describe(
          'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
        ),
        'linkedAccountId?': type('string').describe('The ID of the linked account.'),
        'paymentServiceProviderLinkInfo?': PaymentServiceProviderLinkInfoSchema,
        'services?': type('string[]').describe(
          ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
        ),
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
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
        'languageCode?': type('string').describe(
          'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
        ),
        'phoneNumber?': type('string').describe('Phone number to be verified.'),
        'phoneRegionCode?': type('string').describe(
          'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        ),
        'phoneVerificationMethod?': type(
          "'PHONE_VERIFICATION_METHOD_UNSPECIFIED' | 'SMS' | 'PHONE_CALL'",
        ).describe('Verification method to receive verification code.'),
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
        'labelIds?': type('string[]').describe(
          'The IDs of labels that should be assigned to the account.',
        ),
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
        'phoneVerificationMethod?': type(
          "'PHONE_VERIFICATION_METHOD_UNSPECIFIED' | 'SMS' | 'PHONE_CALL'",
        ).describe('Verification method used to receive verification code.'),
        'verificationCode?': type('string').describe(
          'The verification code that was sent to the phone number for validation.',
        ),
        'verificationId?': type('string').describe(
          'The verification ID returned by `requestphoneverification`.',
        ),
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
        'name?': type('string'),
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
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
        ),
        'rules?': type(AccountTaxTaxRuleSchema)
          .array()
          .describe(
            'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
          ),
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
      type({
        merchantId: type('string'),
        regionCode: type('string'),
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
      type({
        merchantId: type('string'),
        regionCode: type('string'),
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
        'updateMask?': type('string'),
        'businessModel?': type(
          "'BUSINESS_MODEL_UNSPECIFIED' | 'MANUFACTURER' | 'IMPORTER' | 'RESELLER' | 'OTHER'",
        )
          .array()
          .describe('The business models in which merchant participates.'),
        'customerServicePendingEmail?': type('string').describe(
          'The customer service pending email. After verification this field becomes empty.',
        ),
        'customerServicePendingPhoneNumber?': type('string').describe(
          'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
        ),
        'customerServicePendingPhoneRegionCode?': type('string').describe(
          'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
        ),
        'customerServiceVerifiedEmail?': type('string').describe(
          'Output only. The customer service verified email.',
        ),
        'customerServiceVerifiedPhoneNumber?': type('string').describe(
          'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
        ),
        'customerServiceVerifiedPhoneRegionCode?': type('string').describe(
          'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
        ),
        'onlineSalesChannel?': type(
          "'ONLINE_SALES_CHANNEL_UNSPECIFIED' | 'GOOGLE_EXCLUSIVE' | 'GOOGLE_AND_OTHER_WEBSITES'",
        ).describe('The channels through which the merchant is selling.'),
        'participationStage?': type(
          "'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED' | 'NOT_ELIGIBLE' | 'ELIGIBLE' | 'ONBOARDING' | 'ELIGIBLE_FOR_REVIEW' | 'PENDING_REVIEW' | 'REVIEW_DISAPPROVED' | 'ACTIVE' | 'PAUSED'",
        ).describe('Output only. The current participation stage for the program.'),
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
      type({
        merchantId: type('string'),
        regionCode: type('string'),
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
      type({
        merchantId: type('string'),
        regionCode: type('string'),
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
        'customerServiceEmail?': type('string').describe('The customer service email.'),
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
      type({
        merchantId: type('string'),
        regionCode: type('string'),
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
      type({
        merchantId: type('string'),
        regionCode: type('string'),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
        'customLabel0?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
        ),
        'customLabel1?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'customLabel2?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'customLabel3?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'customLabel4?': type('string').describe(
          'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
        ),
        'featuredProduct?': type(CollectionFeaturedProductSchema)
          .array()
          .describe(
            'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
          ),
        'headline?': type('string[]').describe(
          "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
        ),
        'id?': type('string').describe(
          'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
        ),
        'imageLink?': type('string[]').describe(
          'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
        ),
        'language?': type('string').describe(
          'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
        ),
        'link?': type('string').describe(
          "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
        ),
        'mobileLink?': type('string').describe(
          'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
        ),
        'productCountry?': type('string').describe(
          '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
        ),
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
      type({
        merchantId: type('string'),
        collectionId: type('string'),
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
      type({
        merchantId: type('string'),
        collectionId: type('string'),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        merchantId: type('string'),
        collectionId: type('string'),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
        'conversionSourceId?': type('string').describe(
          'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
        ),
        'expireTime?': type('string').describe(
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        ),
        'googleAnalyticsLink?': GoogleAnalyticsLinkSchema,
        'merchantCenterDestination?': MerchantCenterDestinationSchema,
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PENDING'").describe(
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        ),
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
      type({
        merchantId: type('string'),
        conversionSourceId: type('string'),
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
      type({
        merchantId: type('string'),
        conversionSourceId: type('string'),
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
      type({
        merchantId: type('string'),
        conversionSourceId: type('string'),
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
        'updateMask?': type('string'),
        'expireTime?': type('string').describe(
          'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
        ),
        'googleAnalyticsLink?': GoogleAnalyticsLinkSchema,
        'merchantCenterDestination?': MerchantCenterDestinationSchema,
        'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED' | 'PENDING'").describe(
          "Output only. Current state of this conversion source. Can't be edited through the API.",
        ),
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
      type({
        merchantId: type('string'),
        conversionSourceId: type('string'),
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
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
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
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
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
        'attributeLanguage?': type('string').describe(
          'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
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
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
        ),
        'name?': type('string').describe(
          'Required for insert. A descriptive name of the data feed.',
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
        'feedLabel?': type('string'),
        'language?': type('string'),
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
        'regionCode?': type('string').describe(
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
        ),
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
      description: 'Retrieves the list of accessible Business Profiles.',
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
      description: 'Requests access to a specified Business Profile.',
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
        'acknowledged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdEndDate?': type('string'),
        'createdStartDate?': type('string'),
        'googleOrderIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderBy?': type("'RETURN_CREATION_TIME_DESC' | 'RETURN_CREATION_TIME_ASC'"),
        'pageToken?': type('string'),
        'shipmentStates?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'NEW' | 'SHIPPED' | 'COMPLETED' | 'UNDELIVERABLE' | 'PENDING'").array(),
        ),
        'shipmentStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'NEW' | 'IN_PROGRESS' | 'PROCESSED'").array(),
        ),
        'shipmentTrackingNumbers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'shipmentTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'BY_MAIL' | 'RETURNLESS' | 'CONTACT_CUSTOMER_SUPPORT'").array(),
        ),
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
        'lineItems?': type(OrderreturnsLineItemSchema)
          .array()
          .describe('The list of line items to return.'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'orderId?': type('string').describe('The ID of the order.'),
        'returnMethodType?': type('string').describe('The way of the package being returned.'),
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
  postMerchantIdOrderreturnsReturnIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/orderreturns/{returnId}/acknowledge',
      tags: ['orderreturns'],
      description: 'Acks an order return in your Merchant Center account.',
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
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order return.',
        ),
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
        'carrier?': type('string').describe('Name of the carrier.'),
        'labelUri?': type('string').describe('The URL for the return shipping label in PDF format'),
        'trackingId?': type('string').describe('The tracking id of this return label.'),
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
        'fullChargeReturnShippingCost?': type('boolean').describe(
          'Option to charge the customer return shipping cost.',
        ),
        'operationId?': type('string').describe(
          '[required] The ID of the operation, unique across all operations for a given order return.',
        ),
        'refundShippingFee?': OrderreturnsRefundOperationSchema,
        'returnItems?': type(OrderreturnsReturnItemSchema)
          .array()
          .describe('The list of items to return.'),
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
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
          'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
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
        'priceAmount?': PriceSchema,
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
        'taxAmount?': PriceSchema,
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
        'items?': type(OrdersCustomBatchRequestEntryRefundItemItemSchema)
          .array()
          .describe(
            'The items that are refunded. Either Item or Shipping must be provided in the request.',
          ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
        'shipping?': OrdersCustomBatchRequestEntryRefundItemShippingSchema,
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
        'amount?': MonetaryAmountSchema,
        'fullRefund?': type('boolean').describe(
          "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'reason?': type('string').describe(
          'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
        ),
        'reasonText?': type('string').describe('The explanation of the reason.'),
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
        'priceAmount?': PriceSchema,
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
        'taxAmount?': PriceSchema,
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
        'lineItems?': type(OrderShipmentLineItemShipmentSchema)
          .array()
          .describe('Line items to ship.'),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'shipmentGroupId?': type('string').describe(
          'ID of the shipment group. Required for orders that use the orderinvoices service.',
        ),
        'shipmentInfos?': type(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema)
          .array()
          .describe(
            'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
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
          "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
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
          "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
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
        'lastPickupDate?': type('string').describe(
          'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
        ),
        'operationId?': type('string').describe(
          'The ID of the operation. Unique across all operations for a given order.',
        ),
        'readyPickupDate?': type('string').describe(
          'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
        ),
        'scheduledDeliveryDetails?':
          OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
        'shipmentId?': type('string').describe('The ID of the shipment.'),
        'status?': type('string').describe(
          'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
        ),
        'trackingId?': type('string').describe(
          'The tracking ID for the shipment. Not updated if missing.',
        ),
        'undeliveredDate?': type('string').describe(
          'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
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
  postMerchantIdOrdertrackingsignals: oc
    .route({
      method: 'POST',
      path: '/{merchantId}/ordertrackingsignals',
      tags: ['ordertrackingsignals'],
      description: 'Creates new order tracking signal.',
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
        'customerShippingFee?': PriceAmountSchema,
        'deliveryPostalCode?': type('string').describe(
          'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
        ),
        'deliveryRegionCode?': type('string').describe(
          'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
        ),
        'lineItems?': type(OrderTrackingSignalLineItemDetailsSchema)
          .array()
          .describe('Information about line items in the order.'),
        'orderCreatedTime?': DateTimeSchema,
        'orderId?': type('string').describe(
          'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
        ),
        'orderTrackingSignalId?': type('string').describe(
          'Output only. The ID that uniquely identifies this order tracking signal.',
        ),
        'shipmentLineItemMapping?': type(OrderTrackingSignalShipmentLineItemMappingSchema)
          .array()
          .describe('The mapping of the line items to the shipment information.'),
        'shippingInfo?': type(OrderTrackingSignalShippingInfoSchema)
          .array()
          .describe('The shipping information for the order.'),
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
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'gtin?': type('string').describe('Global Trade Item Number.'),
        'itemId?': type('string').describe('Required. A unique identifier for the item.'),
        'price?': PriceSchema,
        'quantity?': type('string').describe('Required. The available quantity of the item.'),
        'storeCode?': type('string').describe(
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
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
          "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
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
        'areaDeliveryTimes?': type(ProductDeliveryTimeAreaDeliveryTimeSchema)
          .array()
          .describe(
            'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
          ),
        'productId?': ProductIdSchema,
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
        'feedId?': type('string'),
        'additionalImageLinks?': type('string[]').describe(
          'Additional URLs of images of the item.',
        ),
        'additionalSizeType?': type('string').describe(
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
        ),
        'adsGrouping?': type('string').describe(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
        'adsLabels?': type('string[]').describe('Similar to ads_grouping, but only works on CPC.'),
        'adsRedirect?': type('string').describe(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
        'adult?': type('boolean').describe(
          'Should be set to true if the item is targeted towards adults.',
        ),
        'ageGroup?': type('string').describe('Target age group of the item.'),
        'availability?': type('string').describe('Availability status of the item.'),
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
        'condition?': type('string').describe('Condition or state of the item.'),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'costOfGoodsSold?': PriceSchema,
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          ),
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
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'excludedDestinations?': type('string[]').describe(
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
        ),
        'expirationDate?': type('string').describe(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
        'externalSellerId?': type('string').describe(
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
        ),
        'feedLabel?': type('string').describe(
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
        ),
        'gender?': type('string').describe('Target gender of the item.'),
        'googleProductCategory?': type('string').describe(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
        'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
        'id?': type('string').describe(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
        ),
        'identifierExists?': type('boolean').describe(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
        'imageLink?': type('string').describe('URL of an image of the item.'),
        'includedDestinations?': type('string[]').describe(
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
        ),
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
        'lifestyleImageLinks?': type('string[]').describe(
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
        ),
        'link?': type('string').describe(
          "URL directly linking to your item's page on your website.",
        ),
        'linkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront.',
        ),
        'loyaltyPoints?': LoyaltyPointsSchema,
        'material?': type('string').describe('The material of which the item is made.'),
        'maxEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'maxHandlingTime?': type('string').describe(
          'Maximal product handling time (in business days).',
        ),
        'minEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'minHandlingTime?': type('string').describe(
          'Minimal product handling time (in business days).',
        ),
        'mobileLink?': type('string').describe(
          "URL for the mobile-optimized version of your item's landing page.",
        ),
        'mobileLinkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront optimized for mobile devices.',
        ),
        'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
        'multipack?': type('string').describe(
          'The number of identical products in a merchant-defined multipack.',
        ),
        'offerId?': type('string').describe(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
        'pattern?': type('string').describe("The item's pattern (for example, polka dots)."),
        'pause?': type('string').describe(
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
        ),
        'pickupMethod?': type('string').describe(
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
        ),
        'pickupSla?': type('string').describe(
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
        ),
        'price?': PriceSchema,
        'productDetails?': type(ProductProductDetailSchema)
          .array()
          .describe('Technical specification or additional product details.'),
        'productHeight?': ProductDimensionSchema,
        'productHighlights?': type('string[]').describe(
          'Bullet points describing the most relevant highlights of a product.',
        ),
        'productLength?': ProductDimensionSchema,
        'productTypes?': type('string[]').describe(
          'Categories of the item (formatted as in product data specification).',
        ),
        'productWeight?': ProductWeightSchema,
        'productWidth?': ProductDimensionSchema,
        'promotionIds?': type('string[]').describe('The unique ID of a promotion.'),
        'salePrice?': PriceSchema,
        'salePriceEffectiveDate?': type('string').describe(
          'Date range during which the item is on sale (see product data specification ).',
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
        'shoppingAdsExcludedCountries?': type('string[]').describe(
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
        ),
        'sizeSystem?': type('string').describe(
          'System in which the size is specified. Recommended for apparel items.',
        ),
        'sizeType?': type('string').describe('The cut of the item. Recommended for apparel items.'),
        'sizes?': type('string[]').describe(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
        'source?': type('string').describe(
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
        'subscriptionCost?': ProductSubscriptionCostSchema,
        'targetCountry?': type('string').describe(
          "Required. The CLDR territory code for the item's country of sale.",
        ),
        'taxCategory?': type('string').describe(
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
        ),
        'taxes?': type(ProductTaxSchema).array().describe('Tax information.'),
        'title?': type('string').describe('Title of the item.'),
        'transitTimeLabel?': type('string').describe(
          'The transit time label of the product, used to group product in account-level transit time tables.',
        ),
        'unitPricingBaseMeasure?': ProductUnitPricingBaseMeasureSchema,
        'unitPricingMeasure?': ProductUnitPricingMeasureSchema,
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
        'feedId?': type('string'),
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
        'updateMask?': type('string'),
        'additionalImageLinks?': type('string[]').describe(
          'Additional URLs of images of the item.',
        ),
        'additionalSizeType?': type('string').describe(
          'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
        ),
        'adsGrouping?': type('string').describe(
          'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
        ),
        'adsLabels?': type('string[]').describe('Similar to ads_grouping, but only works on CPC.'),
        'adsRedirect?': type('string').describe(
          'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
        ),
        'adult?': type('boolean').describe(
          'Should be set to true if the item is targeted towards adults.',
        ),
        'ageGroup?': type('string').describe('Target age group of the item.'),
        'availability?': type('string').describe('Availability status of the item.'),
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
        'condition?': type('string').describe('Condition or state of the item.'),
        'contentLanguage?': type('string').describe(
          'Required. The two-letter ISO 639-1 language code for the item.',
        ),
        'costOfGoodsSold?': PriceSchema,
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
          ),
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
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'excludedDestinations?': type('string[]').describe(
          'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
        ),
        'expirationDate?': type('string').describe(
          'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
        ),
        'externalSellerId?': type('string').describe(
          "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
        ),
        'feedLabel?': type('string').describe(
          'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
        ),
        'gender?': type('string').describe('Target gender of the item.'),
        'googleProductCategory?': type('string').describe(
          "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
        ),
        'gtin?': type('string').describe('Global Trade Item Number (GTIN) of the item.'),
        'id?': type('string').describe(
          'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
        ),
        'identifierExists?': type('boolean').describe(
          'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
        ),
        'imageLink?': type('string').describe('URL of an image of the item.'),
        'includedDestinations?': type('string[]').describe(
          'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
        ),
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
        'lifestyleImageLinks?': type('string[]').describe(
          'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
        ),
        'link?': type('string').describe(
          "URL directly linking to your item's page on your website.",
        ),
        'linkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront.',
        ),
        'loyaltyPoints?': LoyaltyPointsSchema,
        'material?': type('string').describe('The material of which the item is made.'),
        'maxEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'maxHandlingTime?': type('string').describe(
          'Maximal product handling time (in business days).',
        ),
        'minEnergyEfficiencyClass?': type('string').describe(
          'The energy efficiency class as defined in EU directive 2010/30/EU.',
        ),
        'minHandlingTime?': type('string').describe(
          'Minimal product handling time (in business days).',
        ),
        'mobileLink?': type('string').describe(
          "URL for the mobile-optimized version of your item's landing page.",
        ),
        'mobileLinkTemplate?': type('string').describe(
          'URL template for merchant hosted local storefront optimized for mobile devices.',
        ),
        'mpn?': type('string').describe('Manufacturer Part Number (MPN) of the item.'),
        'multipack?': type('string').describe(
          'The number of identical products in a merchant-defined multipack.',
        ),
        'offerId?': type('string').describe(
          'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
        ),
        'pattern?': type('string').describe("The item's pattern (for example, polka dots)."),
        'pause?': type('string').describe(
          'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
        ),
        'pickupMethod?': type('string').describe(
          'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
        ),
        'pickupSla?': type('string').describe(
          'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
        ),
        'price?': PriceSchema,
        'productDetails?': type(ProductProductDetailSchema)
          .array()
          .describe('Technical specification or additional product details.'),
        'productHeight?': ProductDimensionSchema,
        'productHighlights?': type('string[]').describe(
          'Bullet points describing the most relevant highlights of a product.',
        ),
        'productLength?': ProductDimensionSchema,
        'productTypes?': type('string[]').describe(
          'Categories of the item (formatted as in product data specification).',
        ),
        'productWeight?': ProductWeightSchema,
        'productWidth?': ProductDimensionSchema,
        'promotionIds?': type('string[]').describe('The unique ID of a promotion.'),
        'salePrice?': PriceSchema,
        'salePriceEffectiveDate?': type('string').describe(
          'Date range during which the item is on sale (see product data specification ).',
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
        'shoppingAdsExcludedCountries?': type('string[]').describe(
          'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
        ),
        'sizeSystem?': type('string').describe(
          'System in which the size is specified. Recommended for apparel items.',
        ),
        'sizeType?': type('string').describe('The cut of the item. Recommended for apparel items.'),
        'sizes?': type('string[]').describe(
          'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
        ),
        'source?': type('string').describe(
          'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
        ),
        'subscriptionCost?': ProductSubscriptionCostSchema,
        'targetCountry?': type('string').describe(
          "Required. The CLDR territory code for the item's country of sale.",
        ),
        'taxCategory?': type('string').describe(
          'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
        ),
        'taxes?': type(ProductTaxSchema).array().describe('Tax information.'),
        'title?': type('string').describe('Title of the item.'),
        'transitTimeLabel?': type('string').describe(
          'The transit time label of the product, used to group product in account-level transit time tables.',
        ),
        'unitPricingBaseMeasure?': ProductUnitPricingBaseMeasureSchema,
        'unitPricingMeasure?': ProductUnitPricingMeasureSchema,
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
        'availability?': type('string').describe(
          'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
        ),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
          ),
        'instoreProductLocation?': type('string').describe('In-store product location.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
        ),
        'pickupMethod?': type('string').describe(
          'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
        ),
        'pickupSla?': type('string').describe(
          'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
        ),
        'price?': PriceSchema,
        'quantity?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'Quantity of the product. Must be nonnegative.',
        ),
        'salePrice?': PriceSchema,
        'salePriceEffectiveDate?': type('string').describe(
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
        ),
        'storeCode?': type('string').describe(
          'Required. Store code of this local inventory resource.',
        ),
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
        'availability?': type('string').describe('The availability of the product.'),
        'customAttributes?': type(CustomAttributeSchema)
          .array()
          .describe(
            'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
          ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
        ),
        'price?': PriceSchema,
        'regionId?': type('string').describe('The ID uniquely identifying each region.'),
        'salePrice?': PriceSchema,
        'salePriceEffectiveDate?': type('string').describe(
          "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
        ),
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
        'endDate?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'ruleId?': type('string'),
        'startDate?': type('string'),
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
        'brand?': type('string[]').describe('Product filter by brand for the promotion.'),
        'brandExclusion?': type('string[]').describe(
          'Product filter by brand exclusion for the promotion.',
        ),
        'contentLanguage?': type('string').describe(
          'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
        ),
        'couponValueType?': type(
          "'COUPON_VALUE_TYPE_UNSPECIFIED' | 'MONEY_OFF' | 'PERCENT_OFF' | 'BUY_M_GET_N_MONEY_OFF' | 'BUY_M_GET_N_PERCENT_OFF' | 'BUY_M_GET_MONEY_OFF' | 'BUY_M_GET_PERCENT_OFF' | 'FREE_GIFT' | 'FREE_GIFT_WITH_VALUE' | 'FREE_GIFT_WITH_ITEM_ID' | 'FREE_SHIPPING_STANDARD' | 'FREE_SHIPPING_OVERNIGHT' | 'FREE_SHIPPING_TWO_DAY'",
        ).describe('Required. Coupon value type for the promotion.'),
        'freeGiftDescription?': type('string').describe('Free gift description for the promotion.'),
        'freeGiftItemId?': type('string').describe('Free gift item ID for the promotion.'),
        'freeGiftValue?': PriceAmountSchema,
        'genericRedemptionCode?': type('string').describe(
          'Generic redemption code for the promotion. To be used with the `offerType` field.',
        ),
        'getThisQuantityDiscounted?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The number of items discounted in the promotion.'),
        'id?': type('string').describe(
          'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
        ),
        'itemGroupId?': type('string[]').describe(
          'Product filter by item group ID for the promotion.',
        ),
        'itemGroupIdExclusion?': type('string[]').describe(
          'Product filter by item group ID exclusion for the promotion.',
        ),
        'itemId?': type('string[]').describe('Product filter by item ID for the promotion.'),
        'itemIdExclusion?': type('string[]').describe(
          'Product filter by item ID exclusion for the promotion.',
        ),
        'limitQuantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum purchase quantity for the promotion.'),
        'limitValue?': PriceAmountSchema,
        'longTitle?': type('string').describe('Required. Long title for the promotion.'),
        'minimumPurchaseAmount?': PriceAmountSchema,
        'minimumPurchaseQuantity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum purchase quantity for the promotion.'),
        'moneyBudget?': PriceAmountSchema,
        'moneyOffAmount?': PriceAmountSchema,
        'offerType?': type("'OFFER_TYPE_UNSPECIFIED' | 'NO_CODE' | 'GENERIC_CODE'").describe(
          'Required. Type of the promotion.',
        ),
        'orderLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Order limit for the promotion.'),
        'percentOff?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The percentage discount offered in the promotion.'),
        'productApplicability?': type(
          "'PRODUCT_APPLICABILITY_UNSPECIFIED' | 'ALL_PRODUCTS' | 'SPECIFIC_PRODUCTS'",
        ).describe(
          'Required. Applicability of the promotion to either all products or only specific products.',
        ),
        'productType?': type('string[]').describe(
          'Product filter by product type for the promotion.',
        ),
        'productTypeExclusion?': type('string[]').describe(
          'Product filter by product type exclusion for the promotion.',
        ),
        'promotionDestinationIds?': type('string[]').describe('Destination ID for the promotion.'),
        'promotionDisplayDates?': type('string').describe(
          'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
        ),
        'promotionDisplayTimePeriod?': TimePeriodSchema,
        'promotionEffectiveDates?': type('string').describe(
          'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
        ),
        'promotionEffectiveTimePeriod?': TimePeriodSchema,
        'promotionId?': type('string').describe(
          'Required. The user provided promotion ID to uniquely identify the promotion.',
        ),
        'promotionStatus?': PromotionPromotionStatusSchema,
        'promotionUrl?': type('string').describe(
          "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
        ),
        'redemptionChannel?': type("'REDEMPTION_CHANNEL_UNSPECIFIED' | 'IN_STORE' | 'ONLINE'")
          .array()
          .describe(
            'Required. Redemption channel for the promotion. At least one channel is required.',
          ),
        'shippingServiceNames?': type('string[]').describe(
          'Shipping service names for the promotion.',
        ),
        'storeApplicability?': type(
          "'STORE_APPLICABILITY_UNSPECIFIED' | 'ALL_STORES' | 'SPECIFIC_STORES'",
        ).describe(
          'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
        ),
        'storeCode?': type('string[]').describe('Store codes to include for the promotion.'),
        'storeCodeExclusion?': type('string[]').describe(
          'Store codes to exclude for the promotion.',
        ),
        'targetCountry?': type('string').describe(
          'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
        ),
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
      type({
        merchantId: type('string'),
        id: type('string'),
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
        'cloudTopicName?': type('string').describe(
          'Cloud pub/sub topic to which notifications are sent (read-only).',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
        ),
        'registeredEvents?': type('string[]').describe(
          'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
        ),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
        'allowedTag?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'languageCode?': type('string'),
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
        'interactionType?': type("'INTERACTION_TYPE_UNSPECIFIED' | 'INTERACTION_CLICK'").describe(
          'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
        ),
        'responseToken?': type('string').describe(
          'Required. Token of the response when recommendation was returned.',
        ),
        'subtype?': type('string').describe(
          'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
        ),
        'type?': type('string').describe(
          'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
        ),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
        'regionId?': type('string'),
        'displayName?': type('string').describe('The display name of the region.'),
        'geotargetArea?': RegionGeoTargetAreaSchema,
        'postalCodeArea?': RegionPostalCodeAreaSchema,
        'regionalInventoryEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        ),
        'shippingEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        ),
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
      type({
        merchantId: type('string'),
        regionId: type('string'),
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
      type({
        merchantId: type('string'),
        regionId: type('string'),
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
      type({
        merchantId: type('string'),
        regionId: type('string'),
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
        'updateMask?': type('string'),
        'displayName?': type('string').describe('The display name of the region.'),
        'geotargetArea?': RegionGeoTargetAreaSchema,
        'postalCodeArea?': RegionPostalCodeAreaSchema,
        'regionalInventoryEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
        ),
        'shippingEligible?': type('boolean').describe(
          'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
        ),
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
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
        ),
        'pageToken?': type('string').describe(
          'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
        ),
        'query?': type('string').describe(
          'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
        ),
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
        'countryCode?': type('string'),
        'languageCode?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
        'ruleId?': type('string'),
        'cogsBasedRule?': RepricingRuleCostOfGoodsSaleRuleSchema,
        'countryCode?': type('string').describe(
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
        ),
        'effectiveTimePeriod?': RepricingRuleEffectiveTimeSchema,
        'eligibleOfferMatcher?': RepricingRuleEligibleOfferMatcherSchema,
        'languageCode?': type('string').describe(
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
        ),
        'paused?': type('boolean').describe(
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
        ),
        'restriction?': RepricingRuleRestrictionSchema,
        'statsBasedRule?': RepricingRuleStatsBasedRuleSchema,
        'title?': type('string').describe('The title for the rule.'),
        'type?': type(
          "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
        ).describe('Required. Immutable. The type of the rule.'),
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
      type({
        merchantId: type('string'),
        ruleId: type('string'),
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
      type({
        merchantId: type('string'),
        ruleId: type('string'),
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
      type({
        merchantId: type('string'),
        ruleId: type('string'),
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
        'cogsBasedRule?': RepricingRuleCostOfGoodsSaleRuleSchema,
        'countryCode?': type('string').describe(
          'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
        ),
        'effectiveTimePeriod?': RepricingRuleEffectiveTimeSchema,
        'eligibleOfferMatcher?': RepricingRuleEligibleOfferMatcherSchema,
        'languageCode?': type('string').describe(
          'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
        ),
        'paused?': type('boolean').describe(
          'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
        ),
        'restriction?': RepricingRuleRestrictionSchema,
        'statsBasedRule?': RepricingRuleStatsBasedRuleSchema,
        'title?': type('string').describe('The title for the rule.'),
        'type?': type(
          "'REPRICING_RULE_TYPE_UNSPECIFIED' | 'TYPE_STATS_BASED' | 'TYPE_COGS_BASED' | 'TYPE_SALES_VOLUME_BASED' | 'TYPE_COMPETITIVE_PRICE'",
        ).describe('Required. Immutable. The type of the rule.'),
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
      type({
        merchantId: type('string'),
        ruleId: type('string'),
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
        'endDate?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
        'startDate?': type('string'),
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
        'country?': type('string'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
        'address?': ReturnAddressAddressSchema,
        'country?': type('string').describe(
          'Required. The country of sale where the return address is applicable.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
        ),
        'label?': type('string').describe(
          'Required. The user-defined label of the return address. For the default address, use the label "default".',
        ),
        'phoneNumber?': type('string').describe(
          "Required. The merchant's contact phone number regarding the return.",
        ),
        'returnAddressId?': type('string').describe('Return address ID generated by Google.'),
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
      type({
        merchantId: type('string'),
        returnAddressId: type('string'),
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
      type({
        merchantId: type('string'),
        returnAddressId: type('string'),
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
          'Required. The country of sale where the return policy is applicable.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
        ),
        'label?': type('string').describe(
          'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
        ),
        'name?': type('string').describe(
          'Required. The name of the policy as shown in Merchant Center.',
        ),
        'nonFreeReturnReasons?': type('string[]').describe(
          'Return reasons that will incur return fees.',
        ),
        'policy?': ReturnPolicyPolicySchema,
        'returnPolicyId?': type('string').describe('Return policy ID generated by Google.'),
        'returnShippingFee?': PriceSchema,
        'seasonalOverrides?': type(ReturnPolicySeasonalOverrideSchema)
          .array()
          .describe('An optional list of seasonal overrides.'),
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
      type({
        merchantId: type('string'),
        returnPolicyId: type('string'),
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
      type({
        merchantId: type('string'),
        returnPolicyId: type('string'),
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
        'countries?': type('string[]').describe(
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
        ),
        'itemConditions?': type("'ITEM_CONDITION_UNSPECIFIED' | 'NEW' | 'USED'")
          .array()
          .describe(
            'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
          ),
        'label?': type('string').describe(
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
        ),
        'name?': type('string').describe('The name of the policy as shown in Merchant Center.'),
        'policy?': ReturnPolicyOnlinePolicySchema,
        'restockingFee?': ReturnPolicyOnlineRestockingFeeSchema,
        'returnMethods?': type(
          "'RETURN_METHOD_UNSPECIFIED' | 'BY_MAIL' | 'IN_STORE' | 'AT_A_KIOSK'",
        )
          .array()
          .describe(
            'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
          ),
        'returnPolicyId?': type('string').describe(
          'Output only. Return policy ID generated by Google.',
        ),
        'returnPolicyUri?': type('string').describe(
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
        ),
        'returnReasonCategoryInfo?': type(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
          .array()
          .describe(
            'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
          ),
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
      type({
        merchantId: type('string'),
        returnPolicyId: type('string'),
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
      type({
        merchantId: type('string'),
        returnPolicyId: type('string'),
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
      type({
        merchantId: type('string'),
        returnPolicyId: type('string'),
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
        'countries?': type('string[]').describe(
          'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
        ),
        'itemConditions?': type("'ITEM_CONDITION_UNSPECIFIED' | 'NEW' | 'USED'")
          .array()
          .describe(
            'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
          ),
        'label?': type('string').describe(
          "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
        ),
        'name?': type('string').describe('The name of the policy as shown in Merchant Center.'),
        'policy?': ReturnPolicyOnlinePolicySchema,
        'restockingFee?': ReturnPolicyOnlineRestockingFeeSchema,
        'returnMethods?': type(
          "'RETURN_METHOD_UNSPECIFIED' | 'BY_MAIL' | 'IN_STORE' | 'AT_A_KIOSK'",
        )
          .array()
          .describe(
            'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
          ),
        'returnPolicyUri?': type('string').describe(
          'The return policy uri. This can used by Google to do a sanity check for the policy.',
        ),
        'returnReasonCategoryInfo?': type(ReturnPolicyOnlineReturnReasonCategoryInfoSchema)
          .array()
          .describe(
            'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
          ),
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
        'transferEndDate?': type('string'),
        'transferStartDate?': type('string'),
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
      type({
        merchantId: type('string'),
        settlementId: type('string'),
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
      type({
        merchantId: type('string'),
        settlementId: type('string'),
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
        'transactionIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'regionCode?': type('string').describe(
          'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
        ),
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
          'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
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
        templateName: type(
          "'TEMPLATE1' | 'TEMPLATE2' | 'TEMPLATE1A' | 'TEMPLATE1B' | 'TEMPLATE3' | 'TEMPLATE4'",
        ),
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
