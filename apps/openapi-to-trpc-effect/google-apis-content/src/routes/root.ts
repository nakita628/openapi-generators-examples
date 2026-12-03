import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountAdsLinkSchema,
  AccountAutomaticImprovementsSchema,
  AccountBusinessInformationSchema,
  AccountConversionSettingsSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountSchema,
  AccountStatusSchema,
  AccountTaxSchema,
  AccountTaxTaxRuleSchema,
  AccountUserSchema,
  AccountYouTubeChannelLinkSchema,
  AccountsClaimWebsiteResponseSchema,
  AccountsLinkResponseSchema,
  AccountsListLinksResponseSchema,
  AccountsListResponseSchema,
  AccountsUpdateLabelsResponseSchema,
  AccountstatusesListResponseSchema,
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
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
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
  LiasettingsGetAccessibleGmbAccountsResponseSchema,
  LiasettingsListResponseSchema,
  LiasettingsRequestGmbAccessResponseSchema,
  LiasettingsRequestInventoryVerificationResponseSchema,
  LiasettingsSetInventoryVerificationContactResponseSchema,
  LiasettingsSetPosDataProviderResponseSchema,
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
  ProductsListResponseSchema,
  ProductstatusesListResponseSchema,
  PromotionPromotionStatusSchema,
  PromotionSchema,
  PubsubNotificationSettingsSchema,
  RegionGeoTargetAreaSchema,
  RegionPostalCodeAreaSchema,
  RegionSchema,
  RegionalInventorySchema,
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
  ReturnaddressListResponseSchema,
  ReturnpolicyListResponseSchema,
  SearchResponseSchema,
  ServiceSchema,
  SettlementReportSchema,
  SettlementreportsListResponseSchema,
  SettlementtransactionsListResponseSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  ShipmentInvoiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
  ShoppingAdsProgramStatusSchema,
  TestOrderSchema,
  TimePeriodSchema,
  VerifyPhoneNumberResponseSchema,
  WarehouseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getCssGroupIdCsses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cssGroupId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCssesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssGroupIdCssesCssDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cssGroupId: Schema.String,
          cssDomainId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CssSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssGroupIdCssesCssDomainIdUpdatelabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cssGroupId: Schema.String,
          cssDomainId: Schema.String,
          labelIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of label IDs.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CssSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          label: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals(['MERCHANT', 'CSS'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountManagement: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
              readOnly: true,
            }),
          ),
          adsLinks: Schema.optionalKey(
            Schema.Array(AccountAdsLinkSchema).annotate({
              description:
                'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
            }),
          ),
          adultContent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the merchant sells adult content.',
            }),
          ),
          automaticImprovements: Schema.optionalKey(
            AccountAutomaticImprovementsSchema.annotate({
              description:
                'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
            }),
          ),
          automaticLabelIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Automatically created label IDs that are assigned to the account by CSS Center.',
            }),
          ),
          businessInformation: Schema.optionalKey(
            AccountBusinessInformationSchema.annotate({
              description: 'The business information of the account.',
            }),
          ),
          conversionSettings: Schema.optionalKey(
            AccountConversionSettingsSchema.annotate({
              description: 'Settings for conversion tracking.',
            }),
          ),
          cssId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of CSS the account belongs to.' }),
          ),
          googleMyBusinessLink: Schema.optionalKey(
            AccountGoogleMyBusinessLinkSchema.annotate({
              description:
                'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. 64-bit Merchant Center account ID.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
            }),
          ),
          labelIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Manually created label IDs that are assigned to the account by CSS.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Display name for the account.' }),
          ),
          sellerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Client-specific, locally-unique, internal ID for the child account.',
            }),
          ),
          users: Schema.optionalKey(
            Schema.Array(AccountUserSchema).annotate({
              description:
                'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: "The merchant's website." }),
          ),
          youtubeChannelLinks: Schema.optionalKey(
            Schema.Array(AccountYouTubeChannelLinkSchema).annotate({
              description:
                'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          view: Schema.optionalKey(Schema.Literals(['MERCHANT', 'CSS'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          accountManagement: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
              readOnly: true,
            }),
          ),
          adsLinks: Schema.optionalKey(
            Schema.Array(AccountAdsLinkSchema).annotate({
              description:
                'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
            }),
          ),
          adultContent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the merchant sells adult content.',
            }),
          ),
          automaticImprovements: Schema.optionalKey(
            AccountAutomaticImprovementsSchema.annotate({
              description:
                'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
            }),
          ),
          automaticLabelIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Automatically created label IDs that are assigned to the account by CSS Center.',
            }),
          ),
          businessInformation: Schema.optionalKey(
            AccountBusinessInformationSchema.annotate({
              description: 'The business information of the account.',
            }),
          ),
          conversionSettings: Schema.optionalKey(
            AccountConversionSettingsSchema.annotate({
              description: 'Settings for conversion tracking.',
            }),
          ),
          cssId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of CSS the account belongs to.' }),
          ),
          googleMyBusinessLink: Schema.optionalKey(
            AccountGoogleMyBusinessLinkSchema.annotate({
              description:
                'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. 64-bit Merchant Center account ID.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
            }),
          ),
          labelIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Manually created label IDs that are assigned to the account by CSS.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Display name for the account.' }),
          ),
          sellerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Client-specific, locally-unique, internal ID for the child account.',
            }),
          ),
          users: Schema.optionalKey(
            Schema.Array(AccountUserSchema).annotate({
              description:
                'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: "The merchant's website." }),
          ),
          youtubeChannelLinks: Schema.optionalKey(
            Schema.Array(AccountYouTubeChannelLinkSchema).annotate({
              description:
                'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdClaimwebsite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          overwrite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsClaimWebsiteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
            }),
          ),
          eCommercePlatformLinkInfo: Schema.optionalKey(
            ECommercePlatformLinkInfoSchema.annotate({
              description: 'Additional information required for `eCommercePlatform` link type.',
            }),
          ),
          linkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
            }),
          ),
          linkedAccountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the linked account.' }),
          ),
          paymentServiceProviderLinkInfo: Schema.optionalKey(
            PaymentServiceProviderLinkInfoSchema.annotate({
              description:
                'Additional information required for `paymentServiceProvider` link type.',
            }),
          ),
          services: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountIdListlinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsListLinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdRequestphoneverification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number to be verified.' }),
          ),
          phoneRegionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
            }),
          ),
          phoneVerificationMethod: Schema.optionalKey(
            Schema.Literals([
              'PHONE_VERIFICATION_METHOD_UNSPECIFIED',
              'SMS',
              'PHONE_CALL',
            ]).annotate({ description: 'Verification method to receive verification code.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestPhoneVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdUpdatelabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          labelIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of labels that should be assigned to the account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsUpdateLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdVerifyphonenumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          phoneVerificationMethod: Schema.optionalKey(
            Schema.Literals([
              'PHONE_VERIFICATION_METHOD_UNSPECIFIED',
              'SMS',
              'PHONE_CALL',
            ]).annotate({ description: 'Verification method used to receive verification code.' }),
          ),
          verificationCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The verification code that was sent to the phone number for validation.',
            }),
          ),
          verificationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The verification ID returned by `requestphoneverification`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyPhoneNumberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          destinations: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountstatusesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatusesAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          destinations: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttax: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccounttaxListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttaxAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTaxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccounttaxAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
            }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(AccountTaxTaxRuleSchema).annotate({
              description:
                'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTaxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuyOnGoogleProgramStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          businessModel: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'BUSINESS_MODEL_UNSPECIFIED',
                'MANUFACTURER',
                'IMPORTER',
                'RESELLER',
                'OTHER',
              ]),
            ).annotate({ description: 'The business models in which merchant participates.' }),
          ),
          customerServicePendingEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The customer service pending email. After verification this field becomes empty.',
            }),
          ),
          customerServicePendingPhoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
            }),
          ),
          customerServicePendingPhoneRegionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
            }),
          ),
          customerServiceVerifiedEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The customer service verified email.',
              readOnly: true,
            }),
          ),
          customerServiceVerifiedPhoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
              readOnly: true,
            }),
          ),
          customerServiceVerifiedPhoneRegionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
              readOnly: true,
            }),
          ),
          onlineSalesChannel: Schema.optionalKey(
            Schema.Literals([
              'ONLINE_SALES_CHANNEL_UNSPECIFIED',
              'GOOGLE_EXCLUSIVE',
              'GOOGLE_AND_OTHER_WEBSITES',
            ]).annotate({ description: 'The channels through which the merchant is selling.' }),
          ),
          participationStage: Schema.optionalKey(
            Schema.Literals([
              'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
              'NOT_ELIGIBLE',
              'ELIGIBLE',
              'ONBOARDING',
              'ELIGIBLE_FOR_REVIEW',
              'PENDING_REVIEW',
              'REVIEW_DISAPPROVED',
              'ACTIVE',
              'PAUSED',
            ]).annotate({
              description: 'Output only. The current participation stage for the program.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuyOnGoogleProgramStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeOnboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.String,
          customerServiceEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The customer service email.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodePause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeRequestreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCollectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          customLabel0: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
            }),
          ),
          customLabel1: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            }),
          ),
          customLabel2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            }),
          ),
          customLabel3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            }),
          ),
          customLabel4: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            }),
          ),
          featuredProduct: Schema.optionalKey(
            Schema.Array(CollectionFeaturedProductSchema).annotate({
              description:
                'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
            }),
          ),
          headline: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
            }),
          ),
          imageLink: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
            }),
          ),
          mobileLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
            }),
          ),
          productCountry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          collectionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          collectionId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCollectionStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatusesCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          collectionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConversionSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          conversionSourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
              readOnly: true,
            }),
          ),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
              readOnly: true,
            }),
          ),
          googleAnalyticsLink: Schema.optionalKey(
            GoogleAnalyticsLinkSchema.annotate({
              description:
                'Immutable. Conversion Source of type "Link to Google Analytics Property".',
            }),
          ),
          merchantCenterDestination: Schema.optionalKey(
            MerchantCenterDestinationSchema.annotate({
              description: 'Conversion Source of type "Merchant Center Tag Destination".',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING']).annotate({
              description:
                "Output only. Current state of this conversion source. Can't be edited through the API.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          conversionSourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          conversionSourceId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          conversionSourceId: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          expireTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
              readOnly: true,
            }),
          ),
          googleAnalyticsLink: Schema.optionalKey(
            GoogleAnalyticsLinkSchema.annotate({
              description:
                'Immutable. Conversion Source of type "Link to Google Analytics Property".',
            }),
          ),
          merchantCenterDestination: Schema.optionalKey(
            MerchantCenterDestinationSchema.annotate({
              description: 'Conversion Source of type "Merchant Center Tag Destination".',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING']).annotate({
              description:
                "Output only. Current state of this conversion source. Can't be edited through the API.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsourcesConversionSourceIdUndelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          conversionSourceId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          attributeLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
            }),
          ),
          fetchSchedule: Schema.optionalKey(
            DatafeedFetchScheduleSchema.annotate({
              description: 'Fetch schedule for the feed file.',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The filename of the feed. All feeds must have a unique file name.',
            }),
          ),
          format: Schema.optionalKey(
            DatafeedFormatSchema.annotate({ description: 'Format of the feed file.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for update. The ID of the data feed.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for insert. A descriptive name of the data feed.',
            }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(DatafeedTargetSchema).annotate({
              description:
                'The targets this feed should apply to (country, language, destinations).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          datafeedId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          datafeedId: Schema.String,
          attributeLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
            }),
          ),
          fetchSchedule: Schema.optionalKey(
            DatafeedFetchScheduleSchema.annotate({
              description: 'Fetch schedule for the feed file.',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The filename of the feed. All feeds must have a unique file name.',
            }),
          ),
          format: Schema.optionalKey(
            DatafeedFormatSchema.annotate({ description: 'Format of the feed file.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for update. The ID of the data feed.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for insert. A descriptive name of the data feed.',
            }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(DatafeedTargetSchema).annotate({
              description:
                'The targets this feed should apply to (country, language, destinations).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          datafeedId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeedsDatafeedIdFetchNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          datafeedId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedsFetchNowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedstatusesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatusesDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          datafeedId: Schema.String,
          country: Schema.optionalKey(Schema.String),
          feedLabel: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdFreelistingsprogram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FreeListingsProgramStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdFreelistingsprogramRequestreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiasettingsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiaSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdLiasettingsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          countrySettings: Schema.optionalKey(
            Schema.Array(LiaCountrySettingsSchema).annotate({
              description: 'The LIA settings for each country.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiaSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountIdAccessiblegmbaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiasettingsGetAccessibleGmbAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestgmbaccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          gmbEmail: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiasettingsRequestGmbAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          country: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiasettingsRequestInventoryVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetinventoryverificationcontact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          country: Schema.String,
          language: Schema.String,
          contactName: Schema.String,
          contactEmail: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiasettingsSetInventoryVerificationContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetposdataprovider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          country: Schema.String,
          posDataProviderId: Schema.optionalKey(Schema.String),
          posExternalAccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiasettingsSetPosDataProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateChargeInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          invoiceId: Schema.optionalKey(
            Schema.String.annotate({ description: '[required] The ID of the invoice.' }),
          ),
          invoiceSummary: Schema.optionalKey(
            InvoiceSummarySchema.annotate({ description: '[required] Invoice summary.' }),
          ),
          lineItemInvoices: Schema.optionalKey(
            Schema.Array(ShipmentInvoiceLineItemInvoiceSchema).annotate({
              description: '[required] Invoice details per line item.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[required] The ID of the operation, unique across all operations for a given order.',
            }),
          ),
          shipmentGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderinvoicesCreateChargeInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateRefundInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          invoiceId: Schema.optionalKey(
            Schema.String.annotate({ description: '[required] The ID of the invoice.' }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[required] The ID of the operation, unique across all operations for a given order.',
            }),
          ),
          refundOnlyOption: Schema.optionalKey(
            OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.annotate({
              description:
                'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
            }),
          ),
          returnOption: Schema.optionalKey(
            OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.annotate({
              description:
                'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
            }),
          ),
          shipmentInvoices: Schema.optionalKey(
            Schema.Array(ShipmentInvoiceSchema).annotate({
              description: 'Invoice details for different shipment groups.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderinvoicesCreateRefundInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          disbursementEndDate: Schema.optionalKey(Schema.String),
          disbursementStartDate: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreportsListDisbursementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursementsDisbursementIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          disbursementId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          transactionEndDate: Schema.optionalKey(Schema.String),
          transactionStartDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreportsListTransactionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          acknowledged: Schema.optionalKey(Schema.Boolean),
          createdEndDate: Schema.optionalKey(Schema.String),
          createdStartDate: Schema.optionalKey(Schema.String),
          googleOrderIds: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orderBy: Schema.optionalKey(
            Schema.Literals(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          shipmentStates: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING']),
            ),
          ),
          shipmentStatus: Schema.optionalKey(
            Schema.Array(Schema.Literals(['NEW', 'IN_PROGRESS', 'PROCESSED'])),
          ),
          shipmentTrackingNumbers: Schema.optionalKey(Schema.Array(Schema.String)),
          shipmentTypes: Schema.optionalKey(
            Schema.Array(Schema.Literals(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreturnsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsCreateOrderReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          lineItems: Schema.optionalKey(
            Schema.Array(OrderreturnsLineItemSchema).annotate({
              description: 'The list of line items to return.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          orderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the order.' }),
          ),
          returnMethodType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The way of the package being returned.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreturnsCreateOrderReturnResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturnsReturnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MerchantOrderReturnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnId: Schema.String,
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[required] The ID of the operation, unique across all operations for a given order return.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreturnsAcknowledgeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnId: Schema.String,
          carrier: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the carrier.' }),
          ),
          labelUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL for the return shipping label in PDF format',
            }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tracking id of this return label.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnShippingLabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdProcess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnId: Schema.String,
          fullChargeReturnShippingCost: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to charge the customer return shipping cost.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[required] The ID of the operation, unique across all operations for a given order return.',
            }),
          ),
          refundShippingFee: Schema.optionalKey(
            OrderreturnsRefundOperationSchema.annotate({
              description: 'Refunds for original shipping fee.',
            }),
          ),
          returnItems: Schema.optionalKey(
            Schema.Array(OrderreturnsReturnItemSchema).annotate({
              description: 'The list of items to return.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreturnsProcessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          acknowledged: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orderBy: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          placedDateEnd: Schema.optionalKey(Schema.String),
          placedDateStart: Schema.optionalKey(Schema.String),
          statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersAcknowledgeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancelLineItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          lineItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the line item to cancel. Either lineItemId or productId is required.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          productId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'The quantity to cancel.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersCancelLineItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCaptureOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdInStoreRefundLineItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          lineItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the line item to return. Either lineItemId or productId is required.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          priceAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
            }),
          ),
          productId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'The quantity to return and refund.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
          taxAmount: Schema.optionalKey(
            PriceSchema.annotate({ description: 'The amount of tax to be refunded. Required.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersInStoreRefundLineItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefunditem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          items: Schema.optionalKey(
            Schema.Array(OrdersCustomBatchRequestEntryRefundItemItemSchema).annotate({
              description:
                'The items that are refunded. Either Item or Shipping must be provided in the request.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
          shipping: Schema.optionalKey(
            OrdersCustomBatchRequestEntryRefundItemShippingSchema.annotate({
              description:
                'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersRefundItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefundorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          amount: Schema.optionalKey(
            MonetaryAmountSchema.annotate({
              description:
                'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
            }),
          ),
          fullRefund: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersRefundOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRejectReturnLineItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          lineItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the line item to return. Either lineItemId or productId is required.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          productId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'The quantity to return and refund.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersRejectReturnLineItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdReturnRefundLineItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          lineItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the line item to return. Either lineItemId or productId is required.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          priceAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
            }),
          ),
          productId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'The quantity to return and refund. Quantity is required.',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
          taxAmount: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersReturnRefundLineItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdSetLineItemMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          annotations: Schema.optionalKey(Schema.Array(OrderMerchantProvidedAnnotationSchema)),
          lineItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the line item to set metadata. Either lineItemId or productId is required.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          productId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersSetLineItemMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdShipLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          lineItems: Schema.optionalKey(
            Schema.Array(OrderShipmentLineItemShipmentSchema).annotate({
              description: 'Line items to ship.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          shipmentGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the shipment group. Required for orders that use the orderinvoices service.',
            }),
          ),
          shipmentInfos: Schema.optionalKey(
            Schema.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema).annotate({
              description:
                'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersShipLineItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdTestreturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          items: Schema.optionalKey(
            Schema.Array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema).annotate({
              description: 'Returned items.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersCreateTestReturnResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          deliverByDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
            }),
          ),
          lineItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the line item to set metadata. Either lineItemId or productId is required.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          productId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            }),
          ),
          shipByDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersUpdateLineItemShippingDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateMerchantOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          merchantOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The merchant order id to be assigned to the order. Must be unique per merchant.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersUpdateMerchantOrderIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateShipment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          carrier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
            }),
          ),
          deliveryDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
            }),
          ),
          lastPickupDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
            }),
          ),
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
            }),
          ),
          readyPickupDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
            }),
          ),
          scheduledDeliveryDetails: Schema.optionalKey(
            OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.annotate({
              description: 'Delivery details of the shipment if scheduling is needed.',
            }),
          ),
          shipmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the shipment.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
            }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The tracking ID for the shipment. Not updated if missing.',
            }),
          ),
          undeliveredDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersUpdateShipmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersbymerchantidMerchantOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          merchantOrderId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersGetByMerchantOrderIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdertrackingsignals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          customerShippingFee: Schema.optionalKey(
            PriceAmountSchema.annotate({
              description:
                'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
            }),
          ),
          deliveryPostalCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
            }),
          ),
          deliveryRegionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(OrderTrackingSignalLineItemDetailsSchema).annotate({
              description: 'Information about line items in the order.',
            }),
          ),
          orderCreatedTime: Schema.optionalKey(
            DateTimeSchema.annotate({
              description:
                'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
            }),
          ),
          orderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
            }),
          ),
          orderTrackingSignalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The ID that uniquely identifies this order tracking signal.',
              readOnly: true,
            }),
          ),
          shipmentLineItemMapping: Schema.optionalKey(
            Schema.Array(OrderTrackingSignalShipmentLineItemMappingSchema).annotate({
              description: 'The mapping of the line items to the shipment information.',
            }),
          ),
          shippingInfo: Schema.optionalKey(
            Schema.Array(OrderTrackingSignalShippingInfoSchema).annotate({
              description: 'The shipping information for the order.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderTrackingSignalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          targetMerchantId: Schema.String,
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The two-letter ISO 639-1 language code for the item.',
            }),
          ),
          gtin: Schema.optionalKey(
            Schema.String.annotate({ description: 'Global Trade Item Number.' }),
          ),
          itemId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
          ),
          price: Schema.optionalKey(
            PriceSchema.annotate({ description: 'Required. The current price of the item.' }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The available quantity of the item.',
            }),
          ),
          storeCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
            }),
          ),
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The CLDR territory code for the item.',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The inventory timestamp, in ISO 8601 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PosInventoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdSale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          targetMerchantId: Schema.String,
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The two-letter ISO 639-1 language code for the item.',
            }),
          ),
          gtin: Schema.optionalKey(
            Schema.String.annotate({ description: 'Global Trade Item Number.' }),
          ),
          itemId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. A unique identifier for the item.' }),
          ),
          price: Schema.optionalKey(
            PriceSchema.annotate({ description: 'Required. The price of the item.' }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The relative change of the available quantity. Negative for items returned.',
            }),
          ),
          saleId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique ID to group items from the same sale event.',
            }),
          ),
          storeCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
            }),
          ),
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The CLDR territory code for the item.',
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The inventory timestamp, in ISO 8601 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PosSaleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          targetMerchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PosListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          targetMerchantId: Schema.String,
          gcidCategory: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The business type of the store.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'The store phone number.' }),
          ),
          placeId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Google Place Id of the store location.' }),
          ),
          storeAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. The street address of the store.' }),
          ),
          storeCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. A store identifier that is unique for the given merchant.',
            }),
          ),
          storeName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The merchant or store name.' }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The website url for the store or merchant.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PosStoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          targetMerchantId: Schema.String,
          storeCode: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PosStoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          targetMerchantId: Schema.String,
          storeCode: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductdeliverytime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          areaDeliveryTimes: Schema.optionalKey(
            Schema.Array(ProductDeliveryTimeAreaDeliveryTimeSchema).annotate({
              description:
                'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
            }),
          ),
          productId: Schema.optionalKey(
            ProductIdSchema.annotate({ description: 'Required. The `id` of the product.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductDeliveryTimeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductDeliveryTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          feedId: Schema.optionalKey(Schema.String),
          additionalImageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional URLs of images of the item.',
            }),
          ),
          additionalSizeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
            }),
          ),
          adsGrouping: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
            }),
          ),
          adsLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Similar to ads_grouping, but only works on CPC.',
            }),
          ),
          adsRedirect: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
            }),
          ),
          adult: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Should be set to true if the item is targeted towards adults.',
            }),
          ),
          ageGroup: Schema.optionalKey(
            Schema.String.annotate({ description: 'Target age group of the item.' }),
          ),
          availability: Schema.optionalKey(
            Schema.String.annotate({ description: 'Availability status of the item.' }),
          ),
          availabilityDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
            }),
          ),
          brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the item.' })),
          canonicalLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL for the canonical version of your item's landing page.",
            }),
          ),
          channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
            }),
          ),
          color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the item.' })),
          condition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Condition or state of the item.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The two-letter ISO 639-1 language code for the item.',
            }),
          ),
          costOfGoodsSold: Schema.optionalKey(
            PriceSchema.annotate({
              description: 'Cost of goods sold. Used for gross profit reporting.',
            }),
          ),
          customAttributes: Schema.optionalKey(
            Schema.Array(CustomAttributeSchema).annotate({
              description:
                'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
            }),
          ),
          customLabel0: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 0 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 1 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 2 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 3 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 4 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the item.' }),
          ),
          displayAdsId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An identifier for an item for dynamic remarketing campaigns.',
            }),
          ),
          displayAdsLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL directly to your item's landing page for dynamic remarketing campaigns.",
            }),
          ),
          displayAdsSimilarIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Advertiser-specified recommendations.',
            }),
          ),
          displayAdsTitle: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Title of an item for dynamic remarketing campaigns.',
            }),
          ),
          displayAdsValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Offer margin for dynamic remarketing campaigns.',
            }),
          ),
          energyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
            }),
          ),
          excludedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
            }),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
            }),
          ),
          externalSellerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
            }),
          ),
          feedLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({ description: 'Target gender of the item.' }),
          ),
          googleProductCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
            }),
          ),
          gtin: Schema.optionalKey(
            Schema.String.annotate({ description: 'Global Trade Item Number (GTIN) of the item.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
            }),
          ),
          identifierExists: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
            }),
          ),
          imageLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of an image of the item.' }),
          ),
          includedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
            }),
          ),
          installment: Schema.optionalKey(
            InstallmentSchema.annotate({
              description: 'Number and amount of installments to pay for an item.',
            }),
          ),
          isBundle: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
            }),
          ),
          itemGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Shared identifier for all variants of the same product.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
            }),
          ),
          lifestyleImageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL directly linking to your item's page on your website.",
            }),
          ),
          linkTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL template for merchant hosted local storefront.',
            }),
          ),
          loyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description:
                'Loyalty points that users receive after purchasing the item. Japan only.',
            }),
          ),
          material: Schema.optionalKey(
            Schema.String.annotate({ description: 'The material of which the item is made.' }),
          ),
          maxEnergyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
            }),
          ),
          maxHandlingTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Maximal product handling time (in business days).',
            }),
          ),
          minEnergyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
            }),
          ),
          minHandlingTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Minimal product handling time (in business days).',
            }),
          ),
          mobileLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL for the mobile-optimized version of your item's landing page.",
            }),
          ),
          mobileLinkTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL template for merchant hosted local storefront optimized for mobile devices.',
            }),
          ),
          mpn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Manufacturer Part Number (MPN) of the item.' }),
          ),
          multipack: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of identical products in a merchant-defined multipack.',
            }),
          ),
          offerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
            }),
          ),
          pattern: Schema.optionalKey(
            Schema.String.annotate({
              description: "The item's pattern (for example, polka dots).",
            }),
          ),
          pause: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
            }),
          ),
          pickupMethod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
            }),
          ),
          pickupSla: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
            }),
          ),
          price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the item.' })),
          productDetails: Schema.optionalKey(
            Schema.Array(ProductProductDetailSchema).annotate({
              description: 'Technical specification or additional product details.',
            }),
          ),
          productHeight: Schema.optionalKey(
            ProductDimensionSchema.annotate({
              description:
                'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            }),
          ),
          productHighlights: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Bullet points describing the most relevant highlights of a product.',
            }),
          ),
          productLength: Schema.optionalKey(
            ProductDimensionSchema.annotate({
              description:
                'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            }),
          ),
          productTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Categories of the item (formatted as in product data specification).',
            }),
          ),
          productWeight: Schema.optionalKey(
            ProductWeightSchema.annotate({
              description:
                'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
            }),
          ),
          productWidth: Schema.optionalKey(
            ProductDimensionSchema.annotate({
              description:
                'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            }),
          ),
          promotionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The unique ID of a promotion.' }),
          ),
          salePrice: Schema.optionalKey(
            PriceSchema.annotate({ description: 'Advertised sale price of the item.' }),
          ),
          salePriceEffectiveDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date range during which the item is on sale (see product data specification ).',
            }),
          ),
          sellOnGoogleQuantity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The quantity of the product that is available for selling on Google. Supported only for online products.',
            }),
          ),
          shipping: Schema.optionalKey(
            Schema.Array(ProductShippingSchema).annotate({ description: 'Shipping rules.' }),
          ),
          shippingHeight: Schema.optionalKey(
            ProductShippingDimensionSchema.annotate({
              description: 'Height of the item for shipping.',
            }),
          ),
          shippingLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The shipping label of the product, used to group product in account-level shipping rules.',
            }),
          ),
          shippingLength: Schema.optionalKey(
            ProductShippingDimensionSchema.annotate({
              description: 'Length of the item for shipping.',
            }),
          ),
          shippingWeight: Schema.optionalKey(
            ProductShippingWeightSchema.annotate({
              description: 'Weight of the item for shipping.',
            }),
          ),
          shippingWidth: Schema.optionalKey(
            ProductShippingDimensionSchema.annotate({
              description: 'Width of the item for shipping.',
            }),
          ),
          shoppingAdsExcludedCountries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
            }),
          ),
          sizeSystem: Schema.optionalKey(
            Schema.String.annotate({
              description: 'System in which the size is specified. Recommended for apparel items.',
            }),
          ),
          sizeType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The cut of the item. Recommended for apparel items.',
            }),
          ),
          sizes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
            }),
          ),
          subscriptionCost: Schema.optionalKey(
            ProductSubscriptionCostSchema.annotate({
              description:
                'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
            }),
          ),
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description: "Required. The CLDR territory code for the item's country of sale.",
            }),
          ),
          taxCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
            }),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(ProductTaxSchema).annotate({ description: 'Tax information.' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the item.' })),
          transitTimeLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The transit time label of the product, used to group product in account-level transit time tables.',
            }),
          ),
          unitPricingBaseMeasure: Schema.optionalKey(
            ProductUnitPricingBaseMeasureSchema.annotate({
              description: 'The preference of the denominator of the unit price.',
            }),
          ),
          unitPricingMeasure: Schema.optionalKey(
            ProductUnitPricingMeasureSchema.annotate({
              description: 'The measure and dimension of an item.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
          feedId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          additionalImageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional URLs of images of the item.',
            }),
          ),
          additionalSizeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
            }),
          ),
          adsGrouping: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
            }),
          ),
          adsLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Similar to ads_grouping, but only works on CPC.',
            }),
          ),
          adsRedirect: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
            }),
          ),
          adult: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Should be set to true if the item is targeted towards adults.',
            }),
          ),
          ageGroup: Schema.optionalKey(
            Schema.String.annotate({ description: 'Target age group of the item.' }),
          ),
          availability: Schema.optionalKey(
            Schema.String.annotate({ description: 'Availability status of the item.' }),
          ),
          availabilityDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
            }),
          ),
          brand: Schema.optionalKey(Schema.String.annotate({ description: 'Brand of the item.' })),
          canonicalLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL for the canonical version of your item's landing page.",
            }),
          ),
          channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
            }),
          ),
          color: Schema.optionalKey(Schema.String.annotate({ description: 'Color of the item.' })),
          condition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Condition or state of the item.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The two-letter ISO 639-1 language code for the item.',
            }),
          ),
          costOfGoodsSold: Schema.optionalKey(
            PriceSchema.annotate({
              description: 'Cost of goods sold. Used for gross profit reporting.',
            }),
          ),
          customAttributes: Schema.optionalKey(
            Schema.Array(CustomAttributeSchema).annotate({
              description:
                'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
            }),
          ),
          customLabel0: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 0 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 1 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 2 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 3 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          customLabel4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom label 4 for custom grouping of items in a Shopping campaign.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the item.' }),
          ),
          displayAdsId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An identifier for an item for dynamic remarketing campaigns.',
            }),
          ),
          displayAdsLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL directly to your item's landing page for dynamic remarketing campaigns.",
            }),
          ),
          displayAdsSimilarIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Advertiser-specified recommendations.',
            }),
          ),
          displayAdsTitle: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Title of an item for dynamic remarketing campaigns.',
            }),
          ),
          displayAdsValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Offer margin for dynamic remarketing campaigns.',
            }),
          ),
          energyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
            }),
          ),
          excludedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
            }),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
            }),
          ),
          externalSellerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
            }),
          ),
          feedLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({ description: 'Target gender of the item.' }),
          ),
          googleProductCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
            }),
          ),
          gtin: Schema.optionalKey(
            Schema.String.annotate({ description: 'Global Trade Item Number (GTIN) of the item.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
            }),
          ),
          identifierExists: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
            }),
          ),
          imageLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of an image of the item.' }),
          ),
          includedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
            }),
          ),
          installment: Schema.optionalKey(
            InstallmentSchema.annotate({
              description: 'Number and amount of installments to pay for an item.',
            }),
          ),
          isBundle: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
            }),
          ),
          itemGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Shared identifier for all variants of the same product.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
            }),
          ),
          lifestyleImageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL directly linking to your item's page on your website.",
            }),
          ),
          linkTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL template for merchant hosted local storefront.',
            }),
          ),
          loyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description:
                'Loyalty points that users receive after purchasing the item. Japan only.',
            }),
          ),
          material: Schema.optionalKey(
            Schema.String.annotate({ description: 'The material of which the item is made.' }),
          ),
          maxEnergyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
            }),
          ),
          maxHandlingTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Maximal product handling time (in business days).',
            }),
          ),
          minEnergyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The energy efficiency class as defined in EU directive 2010/30/EU.',
            }),
          ),
          minHandlingTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Minimal product handling time (in business days).',
            }),
          ),
          mobileLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL for the mobile-optimized version of your item's landing page.",
            }),
          ),
          mobileLinkTemplate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL template for merchant hosted local storefront optimized for mobile devices.',
            }),
          ),
          mpn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Manufacturer Part Number (MPN) of the item.' }),
          ),
          multipack: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number of identical products in a merchant-defined multipack.',
            }),
          ),
          offerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
            }),
          ),
          pattern: Schema.optionalKey(
            Schema.String.annotate({
              description: "The item's pattern (for example, polka dots).",
            }),
          ),
          pause: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
            }),
          ),
          pickupMethod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
            }),
          ),
          pickupSla: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
            }),
          ),
          price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the item.' })),
          productDetails: Schema.optionalKey(
            Schema.Array(ProductProductDetailSchema).annotate({
              description: 'Technical specification or additional product details.',
            }),
          ),
          productHeight: Schema.optionalKey(
            ProductDimensionSchema.annotate({
              description:
                'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            }),
          ),
          productHighlights: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Bullet points describing the most relevant highlights of a product.',
            }),
          ),
          productLength: Schema.optionalKey(
            ProductDimensionSchema.annotate({
              description:
                'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            }),
          ),
          productTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Categories of the item (formatted as in product data specification).',
            }),
          ),
          productWeight: Schema.optionalKey(
            ProductWeightSchema.annotate({
              description:
                'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
            }),
          ),
          productWidth: Schema.optionalKey(
            ProductDimensionSchema.annotate({
              description:
                'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            }),
          ),
          promotionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The unique ID of a promotion.' }),
          ),
          salePrice: Schema.optionalKey(
            PriceSchema.annotate({ description: 'Advertised sale price of the item.' }),
          ),
          salePriceEffectiveDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date range during which the item is on sale (see product data specification ).',
            }),
          ),
          sellOnGoogleQuantity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The quantity of the product that is available for selling on Google. Supported only for online products.',
            }),
          ),
          shipping: Schema.optionalKey(
            Schema.Array(ProductShippingSchema).annotate({ description: 'Shipping rules.' }),
          ),
          shippingHeight: Schema.optionalKey(
            ProductShippingDimensionSchema.annotate({
              description: 'Height of the item for shipping.',
            }),
          ),
          shippingLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The shipping label of the product, used to group product in account-level shipping rules.',
            }),
          ),
          shippingLength: Schema.optionalKey(
            ProductShippingDimensionSchema.annotate({
              description: 'Length of the item for shipping.',
            }),
          ),
          shippingWeight: Schema.optionalKey(
            ProductShippingWeightSchema.annotate({
              description: 'Weight of the item for shipping.',
            }),
          ),
          shippingWidth: Schema.optionalKey(
            ProductShippingDimensionSchema.annotate({
              description: 'Width of the item for shipping.',
            }),
          ),
          shoppingAdsExcludedCountries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
            }),
          ),
          sizeSystem: Schema.optionalKey(
            Schema.String.annotate({
              description: 'System in which the size is specified. Recommended for apparel items.',
            }),
          ),
          sizeType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The cut of the item. Recommended for apparel items.',
            }),
          ),
          sizes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
            }),
          ),
          subscriptionCost: Schema.optionalKey(
            ProductSubscriptionCostSchema.annotate({
              description:
                'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
            }),
          ),
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description: "Required. The CLDR territory code for the item's country of sale.",
            }),
          ),
          taxCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
            }),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(ProductTaxSchema).annotate({ description: 'Tax information.' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the item.' })),
          transitTimeLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The transit time label of the product, used to group product in account-level transit time tables.',
            }),
          ),
          unitPricingBaseMeasure: Schema.optionalKey(
            ProductUnitPricingBaseMeasureSchema.annotate({
              description: 'The preference of the denominator of the unit price.',
            }),
          ),
          unitPricingMeasure: Schema.optionalKey(
            ProductUnitPricingMeasureSchema.annotate({
              description: 'The measure and dimension of an item.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdLocalinventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
          availability: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
            }),
          ),
          customAttributes: Schema.optionalKey(
            Schema.Array(CustomAttributeSchema).annotate({
              description:
                'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
            }),
          ),
          instoreProductLocation: Schema.optionalKey(
            Schema.String.annotate({ description: 'In-store product location.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
            }),
          ),
          pickupMethod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
            }),
          ),
          pickupSla: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
            }),
          ),
          price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the product.' })),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'Quantity of the product. Must be nonnegative.',
            }),
          ),
          salePrice: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
            }),
          ),
          salePriceEffectiveDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
            }),
          ),
          storeCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. Store code of this local inventory resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocalInventorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdRegionalinventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
          availability: Schema.optionalKey(
            Schema.String.annotate({ description: 'The availability of the product.' }),
          ),
          customAttributes: Schema.optionalKey(
            Schema.Array(CustomAttributeSchema).annotate({
              description:
                'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
            }),
          ),
          price: Schema.optionalKey(
            PriceSchema.annotate({ description: 'The price of the product.' }),
          ),
          regionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID uniquely identifying each region.' }),
          ),
          salePrice: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
            }),
          ),
          salePriceEffectiveDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionalInventorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          destinations: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductstatusesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
          destinations: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductIdRepricingreports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          productId: Schema.String,
          endDate: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          ruleId: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRepricingProductReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          brand: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by brand for the promotion.',
            }),
          ),
          brandExclusion: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by brand exclusion for the promotion.',
            }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
            }),
          ),
          couponValueType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Required. Coupon value type for the promotion.' }),
          ),
          freeGiftDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free gift description for the promotion.' }),
          ),
          freeGiftItemId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free gift item ID for the promotion.' }),
          ),
          freeGiftValue: Schema.optionalKey(
            PriceAmountSchema.annotate({ description: 'Free gift value for the promotion.' }),
          ),
          genericRedemptionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Generic redemption code for the promotion. To be used with the `offerType` field.',
            }),
          ),
          getThisQuantityDiscounted: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items discounted in the promotion.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
              readOnly: true,
            }),
          ),
          itemGroupId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by item group ID for the promotion.',
            }),
          ),
          itemGroupIdExclusion: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by item group ID exclusion for the promotion.',
            }),
          ),
          itemId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by item ID for the promotion.',
            }),
          ),
          itemIdExclusion: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by item ID exclusion for the promotion.',
            }),
          ),
          limitQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Maximum purchase quantity for the promotion.',
            }),
          ),
          limitValue: Schema.optionalKey(
            PriceAmountSchema.annotate({
              description: 'Maximum purchase value for the promotion.',
            }),
          ),
          longTitle: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Long title for the promotion.' }),
          ),
          minimumPurchaseAmount: Schema.optionalKey(
            PriceAmountSchema.annotate({
              description: 'Minimum purchase amount for the promotion.',
            }),
          ),
          minimumPurchaseQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Minimum purchase quantity for the promotion.',
            }),
          ),
          moneyBudget: Schema.optionalKey(
            PriceAmountSchema.annotate({ description: 'Cost cap for the promotion.' }),
          ),
          moneyOffAmount: Schema.optionalKey(
            PriceAmountSchema.annotate({
              description: 'The money off amount offered in the promotion.',
            }),
          ),
          offerType: Schema.optionalKey(
            Schema.Literals(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE']).annotate({
              description: 'Required. Type of the promotion.',
            }),
          ),
          orderLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Order limit for the promotion.',
            }),
          ),
          percentOff: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The percentage discount offered in the promotion.',
            }),
          ),
          productApplicability: Schema.optionalKey(
            Schema.Literals([
              'PRODUCT_APPLICABILITY_UNSPECIFIED',
              'ALL_PRODUCTS',
              'SPECIFIC_PRODUCTS',
            ]).annotate({
              description:
                'Required. Applicability of the promotion to either all products or only specific products.',
            }),
          ),
          productType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by product type for the promotion.',
            }),
          ),
          productTypeExclusion: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Product filter by product type exclusion for the promotion.',
            }),
          ),
          promotionDestinationIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Destination ID for the promotion.',
            }),
          ),
          promotionDisplayDates: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
            }),
          ),
          promotionDisplayTimePeriod: Schema.optionalKey(
            TimePeriodSchema.annotate({
              description: "`TimePeriod` representation of the promotion's display dates.",
            }),
          ),
          promotionEffectiveDates: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
            }),
          ),
          promotionEffectiveTimePeriod: Schema.optionalKey(
            TimePeriodSchema.annotate({
              description:
                "Required. `TimePeriod` representation of the promotion's effective dates.",
            }),
          ),
          promotionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user provided promotion ID to uniquely identify the promotion.',
            }),
          ),
          promotionStatus: Schema.optionalKey(
            PromotionPromotionStatusSchema.annotate({
              description: 'Output only. The current status of the promotion.',
              readOnly: true,
            }),
          ),
          promotionUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
            }),
          ),
          redemptionChannel: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE']),
            ).annotate({
              description:
                'Required. Redemption channel for the promotion. At least one channel is required.',
            }),
          ),
          shippingServiceNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Shipping service names for the promotion.',
            }),
          ),
          storeApplicability: Schema.optionalKey(
            Schema.Literals([
              'STORE_APPLICABILITY_UNSPECIFIED',
              'ALL_STORES',
              'SPECIFIC_STORES',
            ]).annotate({
              description:
                'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
            }),
          ),
          storeCode: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Store codes to include for the promotion.',
            }),
          ),
          storeCodeExclusion: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Store codes to exclude for the promotion.',
            }),
          ),
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPromotionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PubsubNotificationSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          cloudTopicName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cloud pub/sub topic to which notifications are sent (read-only).',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
            }),
          ),
          registeredEvents: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PubsubNotificationSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMethodQuotasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRecommendationsGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          allowedTag: Schema.optionalKey(Schema.Array(Schema.String)),
          languageCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateRecommendationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRecommendationsReportInteraction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          interactionType: Schema.optionalKey(
            Schema.Literals(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK']).annotate({
              description:
                'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
            }),
          ),
          responseToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. Token of the response when recommendation was returned.',
            }),
          ),
          subtype: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRegionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionId: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The display name of the region.' }),
          ),
          geotargetArea: Schema.optionalKey(
            RegionGeoTargetAreaSchema.annotate({
              description: 'A list of geotargets that defines the region area.',
            }),
          ),
          postalCodeArea: Schema.optionalKey(
            RegionPostalCodeAreaSchema.annotate({
              description: 'A list of postal codes that defines the region area.',
            }),
          ),
          regionalInventoryEligible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
              readOnly: true,
            }),
          ),
          shippingEligible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegionsRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRegionsRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRegionsRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionId: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The display name of the region.' }),
          ),
          geotargetArea: Schema.optionalKey(
            RegionGeoTargetAreaSchema.annotate({
              description: 'A list of geotargets that defines the region area.',
            }),
          ),
          postalCodeArea: Schema.optionalKey(
            RegionPostalCodeAreaSchema.annotate({
              description: 'A list of postal codes that defines the region area.',
            }),
          ),
          regionalInventoryEligible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
              readOnly: true,
            }),
          ),
          shippingEligible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReportsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
            }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          countryCode: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRepricingRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRepricingrules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          ruleId: Schema.optionalKey(Schema.String),
          cogsBasedRule: Schema.optionalKey(
            RepricingRuleCostOfGoodsSaleRuleSchema.annotate({
              description:
                'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
            }),
          ),
          effectiveTimePeriod: Schema.optionalKey(
            RepricingRuleEffectiveTimeSchema.annotate({
              description: 'Required. Time period when the rule should take effect.',
            }),
          ),
          eligibleOfferMatcher: Schema.optionalKey(
            RepricingRuleEligibleOfferMatcherSchema.annotate({
              description: 'Required. Match criteria for the eligible offers.',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
            }),
          ),
          paused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
            }),
          ),
          restriction: Schema.optionalKey(
            RepricingRuleRestrictionSchema.annotate({
              description: 'Required. Restriction of the rule appliance.',
            }),
          ),
          statsBasedRule: Schema.optionalKey(
            RepricingRuleStatsBasedRuleSchema.annotate({
              description:
                'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title for the rule.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'REPRICING_RULE_TYPE_UNSPECIFIED',
              'TYPE_STATS_BASED',
              'TYPE_COGS_BASED',
              'TYPE_SALES_VOLUME_BASED',
              'TYPE_COMPETITIVE_PRICE',
            ]).annotate({ description: 'Required. Immutable. The type of the rule.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepricingRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepricingRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          ruleId: Schema.String,
          cogsBasedRule: Schema.optionalKey(
            RepricingRuleCostOfGoodsSaleRuleSchema.annotate({
              description:
                'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
            }),
          ),
          effectiveTimePeriod: Schema.optionalKey(
            RepricingRuleEffectiveTimeSchema.annotate({
              description: 'Required. Time period when the rule should take effect.',
            }),
          ),
          eligibleOfferMatcher: Schema.optionalKey(
            RepricingRuleEligibleOfferMatcherSchema.annotate({
              description: 'Required. Match criteria for the eligible offers.',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
            }),
          ),
          paused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
            }),
          ),
          restriction: Schema.optionalKey(
            RepricingRuleRestrictionSchema.annotate({
              description: 'Required. Restriction of the rule appliance.',
            }),
          ),
          statsBasedRule: Schema.optionalKey(
            RepricingRuleStatsBasedRuleSchema.annotate({
              description:
                'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title for the rule.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'REPRICING_RULE_TYPE_UNSPECIFIED',
              'TYPE_STATS_BASED',
              'TYPE_COGS_BASED',
              'TYPE_SALES_VOLUME_BASED',
              'TYPE_COMPETITIVE_PRICE',
            ]).annotate({ description: 'Required. Immutable. The type of the rule.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepricingRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleIdRepricingreports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          ruleId: Schema.String,
          endDate: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRepricingRuleReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          country: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnaddressListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnaddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          address: Schema.optionalKey(
            ReturnAddressAddressSchema.annotate({ description: 'Required. The address.' }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The country of sale where the return address is applicable.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user-defined label of the return address. For the default address, use the label "default".',
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: "Required. The merchant's contact phone number regarding the return.",
            }),
          ),
          returnAddressId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return address ID generated by Google.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnAddressId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnAddressId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnpolicyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The country of sale where the return policy is applicable.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The name of the policy as shown in Merchant Center.',
            }),
          ),
          nonFreeReturnReasons: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Return reasons that will incur return fees.',
            }),
          ),
          policy: Schema.optionalKey(
            ReturnPolicyPolicySchema.annotate({ description: 'Required. The policy.' }),
          ),
          returnPolicyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return policy ID generated by Google.' }),
          ),
          returnShippingFee: Schema.optionalKey(
            PriceSchema.annotate({
              description: 'The return shipping fee that will apply to non free return reasons.',
            }),
          ),
          seasonalOverrides: Schema.optionalKey(
            Schema.Array(ReturnPolicySeasonalOverrideSchema).annotate({
              description: 'An optional list of seasonal overrides.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnPolicyId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnPolicyId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReturnPolicyOnlineResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicyonline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          countries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
            }),
          ),
          itemConditions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'])).annotate({
              description:
                'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the policy as shown in Merchant Center.',
            }),
          ),
          policy: Schema.optionalKey(
            ReturnPolicyOnlinePolicySchema.annotate({ description: 'The return policy.' }),
          ),
          restockingFee: Schema.optionalKey(
            ReturnPolicyOnlineRestockingFeeSchema.annotate({
              description:
                'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
            }),
          ),
          returnMethods: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK']),
            ).annotate({
              description:
                'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
            }),
          ),
          returnPolicyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Return policy ID generated by Google.',
              readOnly: true,
            }),
          ),
          returnPolicyUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The return policy uri. This can used by Google to do a sanity check for the policy.',
            }),
          ),
          returnReasonCategoryInfo: Schema.optionalKey(
            Schema.Array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema).annotate({
              description:
                'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnPolicyId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnPolicyId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          returnPolicyId: Schema.String,
          countries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
            }),
          ),
          itemConditions: Schema.optionalKey(
            Schema.Array(Schema.Literals(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'])).annotate({
              description:
                'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the policy as shown in Merchant Center.',
            }),
          ),
          policy: Schema.optionalKey(
            ReturnPolicyOnlinePolicySchema.annotate({ description: 'The return policy.' }),
          ),
          restockingFee: Schema.optionalKey(
            ReturnPolicyOnlineRestockingFeeSchema.annotate({
              description:
                'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
            }),
          ),
          returnMethods: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK']),
            ).annotate({
              description:
                'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
            }),
          ),
          returnPolicyUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The return policy uri. This can used by Google to do a sanity check for the policy.',
            }),
          ),
          returnReasonCategoryInfo: Schema.optionalKey(
            Schema.Array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema).annotate({
              description:
                'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnPolicyOnlineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          transferEndDate: Schema.optionalKey(Schema.String),
          transferStartDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettlementreportsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          settlementId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettlementReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          settlementId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          transactionIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettlementtransactionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingsettingsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          accountId: Schema.String,
          postalCodeGroups: Schema.optionalKey(
            Schema.Array(PostalCodeGroupSchema).annotate({
              description:
                'A list of postal code groups that can be referred to in `services`. Optional.',
            }),
          ),
          services: Schema.optionalKey(
            Schema.Array(ServiceSchema).annotate({
              description: "The target account's list of services. Optional.",
            }),
          ),
          warehouses: Schema.optionalKey(
            Schema.Array(WarehouseSchema).annotate({
              description: 'Optional. A list of warehouses which can be referred to in `services`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShoppingadsprogram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShoppingAdsProgramStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdShoppingadsprogramRequestreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          regionCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedCarriers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingsettingsGetSupportedCarriersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedHolidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingsettingsGetSupportedHolidaysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedPickupServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingsettingsGetSupportedPickupServicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestorders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
            }),
          ),
          templateName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
            }),
          ),
          testOrder: Schema.optionalKey(
            TestOrderSchema.annotate({ description: 'The test order to create.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersCreateTestOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdAdvance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersAdvanceTestOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdCancelByCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          orderId: Schema.String,
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersCancelTestOrderByCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdTestordertemplatesTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          merchantId: Schema.String,
          templateName: Schema.Literals([
            'TEMPLATE1',
            'TEMPLATE2',
            'TEMPLATE1A',
            'TEMPLATE1B',
            'TEMPLATE3',
            'TEMPLATE4',
          ]),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersGetTestOrderTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
