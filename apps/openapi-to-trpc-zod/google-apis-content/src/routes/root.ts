import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cssGroupId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCssesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssGroupIdCssesCssDomainId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cssGroupId: z.string(),
        cssDomainId: z.string(),
      }),
    )
    .output(CssSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssGroupIdCssesCssDomainIdUpdatelabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cssGroupId: z.string(),
        cssDomainId: z.string(),
        labelIds: z
          .array(z.string())
          .meta({ description: 'The list of label IDs.' })
          .exactOptional(),
      }),
    )
    .output(CssSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        label: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['MERCHANT', 'CSS']).exactOptional(),
      }),
    )
    .output(AccountsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccounts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        automaticImprovements: AccountAutomaticImprovementsSchema.meta({
          description:
            'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
        }).exactOptional(),
        automaticLabelIds: z
          .array(z.string())
          .meta({
            description:
              'Automatically created label IDs that are assigned to the account by CSS Center.',
          })
          .exactOptional(),
        businessInformation: AccountBusinessInformationSchema.meta({
          description: 'The business information of the account.',
        }).exactOptional(),
        conversionSettings: AccountConversionSettingsSchema.meta({
          description: 'Settings for conversion tracking.',
        }).exactOptional(),
        cssId: z
          .string()
          .meta({ description: 'ID of CSS the account belongs to.' })
          .exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.meta({
          description:
            'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
        }).exactOptional(),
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
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        view: z.enum(['MERCHANT', 'CSS']).exactOptional(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccountsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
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
        automaticImprovements: AccountAutomaticImprovementsSchema.meta({
          description:
            'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
        }).exactOptional(),
        automaticLabelIds: z
          .array(z.string())
          .meta({
            description:
              'Automatically created label IDs that are assigned to the account by CSS Center.',
          })
          .exactOptional(),
        businessInformation: AccountBusinessInformationSchema.meta({
          description: 'The business information of the account.',
        }).exactOptional(),
        conversionSettings: AccountConversionSettingsSchema.meta({
          description: 'Settings for conversion tracking.',
        }).exactOptional(),
        cssId: z
          .string()
          .meta({ description: 'ID of CSS the account belongs to.' })
          .exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.meta({
          description:
            'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
        }).exactOptional(),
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
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdAccountsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdClaimwebsite: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        overwrite: z.boolean().exactOptional(),
      }),
    )
    .output(AccountsClaimWebsiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdLink: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
          })
          .exactOptional(),
        eCommercePlatformLinkInfo: ECommercePlatformLinkInfoSchema.meta({
          description: 'Additional information required for `eCommercePlatform` link type.',
        }).exactOptional(),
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
        paymentServiceProviderLinkInfo: PaymentServiceProviderLinkInfoSchema.meta({
          description: 'Additional information required for `paymentServiceProvider` link type.',
        }).exactOptional(),
        services: z
          .array(z.string())
          .meta({
            description:
              ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
          })
          .exactOptional(),
      }),
    )
    .output(AccountsLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountIdListlinks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AccountsListLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdRequestphoneverification: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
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
    .output(RequestPhoneVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdUpdatelabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        labelIds: z
          .array(z.string())
          .meta({ description: 'The IDs of labels that should be assigned to the account.' })
          .exactOptional(),
      }),
    )
    .output(AccountsUpdateLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdVerifyphonenumber: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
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
    .output(VerifyPhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatuses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        destinations: z.array(z.string()).exactOptional(),
        maxResults: z.int().exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AccountstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatusesAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        destinations: z.array(z.string()).exactOptional(),
      }),
    )
    .output(AccountStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttax: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AccounttaxListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttaxAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
      }),
    )
    .output(AccountTaxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccounttaxAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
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
    .output(AccountTaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z.string(),
      }),
    )
    .output(BuyOnGoogleProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z.string(),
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
    .output(BuyOnGoogleProgramStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeActivate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeOnboard: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z.string(),
        customerServiceEmail: z
          .string()
          .meta({ description: 'The customer service email.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodePause: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeRequestreview: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdCollections: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionsCollectionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        collectionId: z.string(),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdCollectionsCollectionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        collectionId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatuses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCollectionStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatusesCollectionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        collectionId: z.string(),
      }),
    )
    .output(CollectionStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(ListConversionSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        googleAnalyticsLink: GoogleAnalyticsLinkSchema.meta({
          description: 'Immutable. Conversion Source of type "Link to Google Analytics Property".',
        }).exactOptional(),
        merchantCenterDestination: MerchantCenterDestinationSchema.meta({
          description: 'Conversion Source of type "Merchant Center Tag Destination".',
        }).exactOptional(),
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
    .output(ConversionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        conversionSourceId: z.string(),
      }),
    )
    .output(ConversionSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        conversionSourceId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        conversionSourceId: z.string(),
        updateMask: z.string().exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
            readOnly: true,
          })
          .exactOptional(),
        googleAnalyticsLink: GoogleAnalyticsLinkSchema.meta({
          description: 'Immutable. Conversion Source of type "Link to Google Analytics Property".',
        }).exactOptional(),
        merchantCenterDestination: MerchantCenterDestinationSchema.meta({
          description: 'Conversion Source of type "Merchant Center Tag Destination".',
        }).exactOptional(),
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
    .output(ConversionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsourcesConversionSourceIdUndelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        conversionSourceId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeeds: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(DatafeedsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeeds: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        fetchSchedule: DatafeedFetchScheduleSchema.meta({
          description: 'Fetch schedule for the feed file.',
        }).exactOptional(),
        fileName: z
          .string()
          .meta({
            description:
              'Required. The filename of the feed. All feeds must have a unique file name.',
          })
          .exactOptional(),
        format: DatafeedFormatSchema.meta({
          description: 'Format of the feed file.',
        }).exactOptional(),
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
    .output(DatafeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        datafeedId: z.string(),
      }),
    )
    .output(DatafeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        datafeedId: z.string(),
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
        fetchSchedule: DatafeedFetchScheduleSchema.meta({
          description: 'Fetch schedule for the feed file.',
        }).exactOptional(),
        fileName: z
          .string()
          .meta({
            description:
              'Required. The filename of the feed. All feeds must have a unique file name.',
          })
          .exactOptional(),
        format: DatafeedFormatSchema.meta({
          description: 'Format of the feed file.',
        }).exactOptional(),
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
    .output(DatafeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        datafeedId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeedsDatafeedIdFetchNow: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        datafeedId: z.string(),
      }),
    )
    .output(DatafeedsFetchNowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatuses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(DatafeedstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatusesDatafeedId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        datafeedId: z.string(),
        country: z.string().exactOptional(),
        feedLabel: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .output(DatafeedStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdFreelistingsprogram: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(FreeListingsProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdFreelistingsprogramRequestreview: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z
          .string()
          .meta({
            description:
              'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LiasettingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
      }),
    )
    .output(LiaSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdLiasettingsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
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
    .output(LiaSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountIdAccessiblegmbaccounts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
      }),
    )
    .output(LiasettingsGetAccessibleGmbAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestgmbaccess: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        gmbEmail: z.string(),
      }),
    )
    .output(LiasettingsRequestGmbAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        country: z.string(),
      }),
    )
    .output(LiasettingsRequestInventoryVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetinventoryverificationcontact: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        country: z.string(),
        language: z.string(),
        contactName: z.string(),
        contactEmail: z.string(),
      }),
    )
    .output(LiasettingsSetInventoryVerificationContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetposdataprovider: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
        country: z.string(),
        posDataProviderId: z.string().exactOptional(),
        posExternalAccountId: z.string().exactOptional(),
      }),
    )
    .output(LiasettingsSetPosDataProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateChargeInvoice: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
        invoiceId: z
          .string()
          .meta({ description: '[required] The ID of the invoice.' })
          .exactOptional(),
        invoiceSummary: InvoiceSummarySchema.meta({
          description: '[required] Invoice summary.',
        }).exactOptional(),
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
    .output(OrderinvoicesCreateChargeInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateRefundInvoice: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema.meta({
            description:
              'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
          }).exactOptional(),
        returnOption:
          OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema.meta({
            description:
              'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
          }).exactOptional(),
        shipmentInvoices: z
          .array(ShipmentInvoiceSchema)
          .meta({ description: 'Invoice details for different shipment groups.' })
          .exactOptional(),
      }),
    )
    .output(OrderinvoicesCreateRefundInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursements: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        disbursementEndDate: z.string().exactOptional(),
        disbursementStartDate: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(OrderreportsListDisbursementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursementsDisbursementIdTransactions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        disbursementId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        transactionEndDate: z.string().exactOptional(),
        transactionStartDate: z.string().exactOptional(),
      }),
    )
    .output(OrderreportsListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        acknowledged: z.boolean().exactOptional(),
        createdEndDate: z.string().exactOptional(),
        createdStartDate: z.string().exactOptional(),
        googleOrderIds: z.array(z.string()).exactOptional(),
        maxResults: z.int().exactOptional(),
        orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
        pageToken: z.string().exactOptional(),
        shipmentStates: z
          .array(z.enum(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING']))
          .exactOptional(),
        shipmentStatus: z.array(z.enum(['NEW', 'IN_PROGRESS', 'PROCESSED'])).exactOptional(),
        shipmentTrackingNumbers: z.array(z.string()).exactOptional(),
        shipmentTypes: z
          .array(z.enum(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT']))
          .exactOptional(),
      }),
    )
    .output(OrderreturnsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsCreateOrderReturn: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
    .output(OrderreturnsCreateOrderReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturnsReturnId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnId: z.string(),
      }),
    )
    .output(MerchantOrderReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdAcknowledge: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnId: z.string(),
        operationId: z
          .string()
          .meta({
            description:
              '[required] The ID of the operation, unique across all operations for a given order return.',
          })
          .exactOptional(),
      }),
    )
    .output(OrderreturnsAcknowledgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdLabels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnId: z.string(),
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
    .output(ReturnShippingLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdProcess: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnId: z.string(),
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
        refundShippingFee: OrderreturnsRefundOperationSchema.meta({
          description: 'Refunds for original shipping fee.',
        }).exactOptional(),
        returnItems: z
          .array(OrderreturnsReturnItemSchema)
          .meta({ description: 'The list of items to return.' })
          .exactOptional(),
      }),
    )
    .output(OrderreturnsProcessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        acknowledged: z.boolean().exactOptional(),
        maxResults: z.int().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placedDateEnd: z.string().exactOptional(),
        placedDateStart: z.string().exactOptional(),
        statuses: z
          .array(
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
          )
          .exactOptional(),
      }),
    )
    .output(OrdersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdAcknowledge: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
        operationId: z
          .string()
          .meta({
            description: 'The ID of the operation. Unique across all operations for a given order.',
          })
          .exactOptional(),
      }),
    )
    .output(OrdersAcknowledgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancelLineItem: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersCancelLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCaptureOrder: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
      }),
    )
    .output(CaptureOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdInStoreRefundLineItem: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
        priceAmount: PriceSchema.meta({
          description:
            'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
        }).exactOptional(),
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
        taxAmount: PriceSchema.meta({
          description: 'The amount of tax to be refunded. Required.',
        }).exactOptional(),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefunditem: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
        shipping: OrdersCustomBatchRequestEntryRefundItemShippingSchema.meta({
          description:
            'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
        }).exactOptional(),
      }),
    )
    .output(OrdersRefundItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefundorder: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
        amount: MonetaryAmountSchema.meta({
          description:
            'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
        }).exactOptional(),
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
    .output(OrdersRefundOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRejectReturnLineItem: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersRejectReturnLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdReturnRefundLineItem: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
        priceAmount: PriceSchema.meta({
          description:
            'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
        }).exactOptional(),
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
        taxAmount: PriceSchema.meta({
          description:
            'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
        }).exactOptional(),
      }),
    )
    .output(OrdersReturnRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdSetLineItemMetadata: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersSetLineItemMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdShipLineItems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersShipLineItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdTestreturn: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
        items: z
          .array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema)
          .meta({ description: 'Returned items.' })
          .exactOptional(),
      }),
    )
    .output(OrdersCreateTestReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetails: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersUpdateLineItemShippingDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateMerchantOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
    .output(OrdersUpdateMerchantOrderIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateShipment: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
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
          OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema.meta({
            description: 'Delivery details of the shipment if scheduling is needed.',
          }).exactOptional(),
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
    .output(OrdersUpdateShipmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersbymerchantidMerchantOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        merchantOrderId: z.string(),
      }),
    )
    .output(OrdersGetByMerchantOrderIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdertrackingsignals: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        customerShippingFee: PriceAmountSchema.meta({
          description:
            'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
        }).exactOptional(),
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
        orderCreatedTime: DateTimeSchema.meta({
          description:
            'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
        }).exactOptional(),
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
    .output(OrderTrackingSignalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdInventory: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        targetMerchantId: z.string(),
        contentLanguage: z
          .string()
          .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
          .exactOptional(),
        gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'Required. A unique identifier for the item.' })
          .exactOptional(),
        price: PriceSchema.meta({
          description: 'Required. The current price of the item.',
        }).exactOptional(),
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
    .output(PosInventoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdSale: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        targetMerchantId: z.string(),
        contentLanguage: z
          .string()
          .meta({ description: 'Required. The two-letter ISO 639-1 language code for the item.' })
          .exactOptional(),
        gtin: z.string().meta({ description: 'Global Trade Item Number.' }).exactOptional(),
        itemId: z
          .string()
          .meta({ description: 'Required. A unique identifier for the item.' })
          .exactOptional(),
        price: PriceSchema.meta({
          description: 'Required. The price of the item.',
        }).exactOptional(),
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
    .output(PosSaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        targetMerchantId: z.string(),
      }),
    )
    .output(PosListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        targetMerchantId: z.string(),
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
    .output(PosStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        targetMerchantId: z.string(),
        storeCode: z.string(),
      }),
    )
    .output(PosStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        targetMerchantId: z.string(),
        storeCode: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductdeliverytime: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        areaDeliveryTimes: z
          .array(ProductDeliveryTimeAreaDeliveryTimeSchema)
          .meta({
            description:
              'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
          })
          .exactOptional(),
        productId: ProductIdSchema.meta({
          description: 'Required. The `id` of the product.',
        }).exactOptional(),
      }),
    )
    .output(ProductDeliveryTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
      }),
    )
    .output(ProductDeliveryTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProducts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ProductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProducts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        costOfGoodsSold: PriceSchema.meta({
          description: 'Cost of goods sold. Used for gross profit reporting.',
        }).exactOptional(),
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
        installment: InstallmentSchema.meta({
          description: 'Number and amount of installments to pay for an item.',
        }).exactOptional(),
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
        loyaltyPoints: LoyaltyPointsSchema.meta({
          description: 'Loyalty points that users receive after purchasing the item. Japan only.',
        }).exactOptional(),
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
        price: PriceSchema.meta({ description: 'Price of the item.' }).exactOptional(),
        productDetails: z
          .array(ProductProductDetailSchema)
          .meta({ description: 'Technical specification or additional product details.' })
          .exactOptional(),
        productHeight: ProductDimensionSchema.meta({
          description:
            'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        }).exactOptional(),
        productHighlights: z
          .array(z.string())
          .meta({
            description: 'Bullet points describing the most relevant highlights of a product.',
          })
          .exactOptional(),
        productLength: ProductDimensionSchema.meta({
          description:
            'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        }).exactOptional(),
        productTypes: z
          .array(z.string())
          .meta({
            description: 'Categories of the item (formatted as in product data specification).',
          })
          .exactOptional(),
        productWeight: ProductWeightSchema.meta({
          description:
            'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
        }).exactOptional(),
        productWidth: ProductDimensionSchema.meta({
          description:
            'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        }).exactOptional(),
        promotionIds: z
          .array(z.string())
          .meta({ description: 'The unique ID of a promotion.' })
          .exactOptional(),
        salePrice: PriceSchema.meta({
          description: 'Advertised sale price of the item.',
        }).exactOptional(),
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
        shippingHeight: ProductShippingDimensionSchema.meta({
          description: 'Height of the item for shipping.',
        }).exactOptional(),
        shippingLabel: z
          .string()
          .meta({
            description:
              'The shipping label of the product, used to group product in account-level shipping rules.',
          })
          .exactOptional(),
        shippingLength: ProductShippingDimensionSchema.meta({
          description: 'Length of the item for shipping.',
        }).exactOptional(),
        shippingWeight: ProductShippingWeightSchema.meta({
          description: 'Weight of the item for shipping.',
        }).exactOptional(),
        shippingWidth: ProductShippingDimensionSchema.meta({
          description: 'Width of the item for shipping.',
        }).exactOptional(),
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
        subscriptionCost: ProductSubscriptionCostSchema.meta({
          description:
            'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
        }).exactOptional(),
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
        unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.meta({
          description: 'The preference of the denominator of the unit price.',
        }).exactOptional(),
        unitPricingMeasure: ProductUnitPricingMeasureSchema.meta({
          description: 'The measure and dimension of an item.',
        }).exactOptional(),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductsProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductsProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
        feedId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdProductsProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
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
        costOfGoodsSold: PriceSchema.meta({
          description: 'Cost of goods sold. Used for gross profit reporting.',
        }).exactOptional(),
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
        installment: InstallmentSchema.meta({
          description: 'Number and amount of installments to pay for an item.',
        }).exactOptional(),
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
        loyaltyPoints: LoyaltyPointsSchema.meta({
          description: 'Loyalty points that users receive after purchasing the item. Japan only.',
        }).exactOptional(),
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
        price: PriceSchema.meta({ description: 'Price of the item.' }).exactOptional(),
        productDetails: z
          .array(ProductProductDetailSchema)
          .meta({ description: 'Technical specification or additional product details.' })
          .exactOptional(),
        productHeight: ProductDimensionSchema.meta({
          description:
            'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        }).exactOptional(),
        productHighlights: z
          .array(z.string())
          .meta({
            description: 'Bullet points describing the most relevant highlights of a product.',
          })
          .exactOptional(),
        productLength: ProductDimensionSchema.meta({
          description:
            'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        }).exactOptional(),
        productTypes: z
          .array(z.string())
          .meta({
            description: 'Categories of the item (formatted as in product data specification).',
          })
          .exactOptional(),
        productWeight: ProductWeightSchema.meta({
          description:
            'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
        }).exactOptional(),
        productWidth: ProductDimensionSchema.meta({
          description:
            'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
        }).exactOptional(),
        promotionIds: z
          .array(z.string())
          .meta({ description: 'The unique ID of a promotion.' })
          .exactOptional(),
        salePrice: PriceSchema.meta({
          description: 'Advertised sale price of the item.',
        }).exactOptional(),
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
        shippingHeight: ProductShippingDimensionSchema.meta({
          description: 'Height of the item for shipping.',
        }).exactOptional(),
        shippingLabel: z
          .string()
          .meta({
            description:
              'The shipping label of the product, used to group product in account-level shipping rules.',
          })
          .exactOptional(),
        shippingLength: ProductShippingDimensionSchema.meta({
          description: 'Length of the item for shipping.',
        }).exactOptional(),
        shippingWeight: ProductShippingWeightSchema.meta({
          description: 'Weight of the item for shipping.',
        }).exactOptional(),
        shippingWidth: ProductShippingDimensionSchema.meta({
          description: 'Width of the item for shipping.',
        }).exactOptional(),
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
        subscriptionCost: ProductSubscriptionCostSchema.meta({
          description:
            'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
        }).exactOptional(),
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
        unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.meta({
          description: 'The preference of the denominator of the unit price.',
        }).exactOptional(),
        unitPricingMeasure: ProductUnitPricingMeasureSchema.meta({
          description: 'The measure and dimension of an item.',
        }).exactOptional(),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdLocalinventory: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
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
        price: PriceSchema.meta({ description: 'Price of the product.' }).exactOptional(),
        quantity: z
          .uint32()
          .meta({ description: 'Quantity of the product. Must be nonnegative.' })
          .exactOptional(),
        salePrice: PriceSchema.meta({
          description:
            'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
        }).exactOptional(),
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
    .output(LocalInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdRegionalinventory: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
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
        price: PriceSchema.meta({ description: 'The price of the product.' }).exactOptional(),
        regionId: z
          .string()
          .meta({ description: 'The ID uniquely identifying each region.' })
          .exactOptional(),
        salePrice: PriceSchema.meta({
          description:
            'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
        }).exactOptional(),
        salePriceEffectiveDate: z
          .string()
          .meta({
            description:
              "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
          })
          .exactOptional(),
      }),
    )
    .output(RegionalInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatuses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        destinations: z.array(z.string()).exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ProductstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
        destinations: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProductStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductIdRepricingreports: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        productId: z.string(),
        endDate: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        ruleId: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
      }),
    )
    .output(ListRepricingProductReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPromotions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        freeGiftValue: PriceAmountSchema.meta({
          description: 'Free gift value for the promotion.',
        }).exactOptional(),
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
        limitValue: PriceAmountSchema.meta({
          description: 'Maximum purchase value for the promotion.',
        }).exactOptional(),
        longTitle: z
          .string()
          .meta({ description: 'Required. Long title for the promotion.' })
          .exactOptional(),
        minimumPurchaseAmount: PriceAmountSchema.meta({
          description: 'Minimum purchase amount for the promotion.',
        }).exactOptional(),
        minimumPurchaseQuantity: z
          .int32()
          .meta({ description: 'Minimum purchase quantity for the promotion.' })
          .exactOptional(),
        moneyBudget: PriceAmountSchema.meta({
          description: 'Cost cap for the promotion.',
        }).exactOptional(),
        moneyOffAmount: PriceAmountSchema.meta({
          description: 'The money off amount offered in the promotion.',
        }).exactOptional(),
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
        promotionDisplayTimePeriod: TimePeriodSchema.meta({
          description: "`TimePeriod` representation of the promotion's display dates.",
        }).exactOptional(),
        promotionEffectiveDates: z
          .string()
          .meta({
            description:
              'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
          })
          .exactOptional(),
        promotionEffectiveTimePeriod: TimePeriodSchema.meta({
          description: "Required. `TimePeriod` representation of the promotion's effective dates.",
        }).exactOptional(),
        promotionId: z
          .string()
          .meta({
            description:
              'Required. The user provided promotion ID to uniquely identify the promotion.',
          })
          .exactOptional(),
        promotionStatus: PromotionPromotionStatusSchema.meta({
          description: 'Output only. The current status of the promotion.',
          readOnly: true,
        }).exactOptional(),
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
    .output(PromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPromotionsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        id: z.string(),
      }),
    )
    .output(PromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(PubsubNotificationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
    .output(PubsubNotificationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdQuotas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMethodQuotasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRecommendationsGenerate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        allowedTag: z.array(z.string()).exactOptional(),
        languageCode: z.string().exactOptional(),
      }),
    )
    .output(GenerateRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRecommendationsReportInteraction: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRegions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionId: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the region.' })
          .exactOptional(),
        geotargetArea: RegionGeoTargetAreaSchema.meta({
          description: 'A list of geotargets that defines the region area.',
        }).exactOptional(),
        postalCodeArea: RegionPostalCodeAreaSchema.meta({
          description: 'A list of postal codes that defines the region area.',
        }).exactOptional(),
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
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegionsRegionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionId: z.string(),
      }),
    )
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRegionsRegionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRegionsRegionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionId: z.string(),
        updateMask: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the region.' })
          .exactOptional(),
        geotargetArea: RegionGeoTargetAreaSchema.meta({
          description: 'A list of geotargets that defines the region area.',
        }).exactOptional(),
        postalCodeArea: RegionPostalCodeAreaSchema.meta({
          description: 'A list of postal codes that defines the region area.',
        }).exactOptional(),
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
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReportsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrules: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        countryCode: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListRepricingRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRepricingrules: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        ruleId: z.string().exactOptional(),
        cogsBasedRule: RepricingRuleCostOfGoodsSaleRuleSchema.meta({
          description:
            'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
          })
          .exactOptional(),
        effectiveTimePeriod: RepricingRuleEffectiveTimeSchema.meta({
          description: 'Required. Time period when the rule should take effect.',
        }).exactOptional(),
        eligibleOfferMatcher: RepricingRuleEligibleOfferMatcherSchema.meta({
          description: 'Required. Match criteria for the eligible offers.',
        }).exactOptional(),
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
        restriction: RepricingRuleRestrictionSchema.meta({
          description: 'Required. Restriction of the rule appliance.',
        }).exactOptional(),
        statsBasedRule: RepricingRuleStatsBasedRuleSchema.meta({
          description:
            'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
        }).exactOptional(),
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
    .output(RepricingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        ruleId: z.string(),
      }),
    )
    .output(RepricingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        ruleId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        ruleId: z.string(),
        cogsBasedRule: RepricingRuleCostOfGoodsSaleRuleSchema.meta({
          description:
            'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
          })
          .exactOptional(),
        effectiveTimePeriod: RepricingRuleEffectiveTimeSchema.meta({
          description: 'Required. Time period when the rule should take effect.',
        }).exactOptional(),
        eligibleOfferMatcher: RepricingRuleEligibleOfferMatcherSchema.meta({
          description: 'Required. Match criteria for the eligible offers.',
        }).exactOptional(),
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
        restriction: RepricingRuleRestrictionSchema.meta({
          description: 'Required. Restriction of the rule appliance.',
        }).exactOptional(),
        statsBasedRule: RepricingRuleStatsBasedRuleSchema.meta({
          description:
            'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
        }).exactOptional(),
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
    .output(RepricingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleIdRepricingreports: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        ruleId: z.string(),
        endDate: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
      }),
    )
    .output(ListRepricingRuleReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddress: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        country: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ReturnaddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnaddress: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        address: ReturnAddressAddressSchema.meta({
          description: 'Required. The address.',
        }).exactOptional(),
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
    .output(ReturnAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnAddressId: z.string(),
      }),
    )
    .output(ReturnAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnAddressId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(ReturnpolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        policy: ReturnPolicyPolicySchema.meta({
          description: 'Required. The policy.',
        }).exactOptional(),
        returnPolicyId: z
          .string()
          .meta({ description: 'Return policy ID generated by Google.' })
          .exactOptional(),
        returnShippingFee: PriceSchema.meta({
          description: 'The return shipping fee that will apply to non free return reasons.',
        }).exactOptional(),
        seasonalOverrides: z
          .array(ReturnPolicySeasonalOverrideSchema)
          .meta({ description: 'An optional list of seasonal overrides.' })
          .exactOptional(),
      }),
    )
    .output(ReturnPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnPolicyId: z.string(),
      }),
    )
    .output(ReturnPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnPolicyId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonline: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(ListReturnPolicyOnlineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicyonline: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        policy: ReturnPolicyOnlinePolicySchema.meta({
          description: 'The return policy.',
        }).exactOptional(),
        restockingFee: ReturnPolicyOnlineRestockingFeeSchema.meta({
          description:
            'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
        }).exactOptional(),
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
    .output(ReturnPolicyOnlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnPolicyId: z.string(),
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnPolicyId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        returnPolicyId: z.string(),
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
        policy: ReturnPolicyOnlinePolicySchema.meta({
          description: 'The return policy.',
        }).exactOptional(),
        restockingFee: ReturnPolicyOnlineRestockingFeeSchema.meta({
          description:
            'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
        }).exactOptional(),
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
    .output(ReturnPolicyOnlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreports: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        transferEndDate: z.string().exactOptional(),
        transferStartDate: z.string().exactOptional(),
      }),
    )
    .output(SettlementreportsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        settlementId: z.string(),
      }),
    )
    .output(SettlementReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementIdTransactions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        settlementId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        transactionIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SettlementtransactionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ShippingsettingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
      }),
    )
    .output(ShippingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        accountId: z.string(),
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
    .output(ShippingSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShoppingadsprogram: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(ShoppingAdsProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdShoppingadsprogramRequestreview: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        regionCode: z
          .string()
          .meta({
            description:
              'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedCarriers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(ShippingsettingsGetSupportedCarriersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedHolidays: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(ShippingsettingsGetSupportedHolidaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedPickupServices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
      }),
    )
    .output(ShippingsettingsGetSupportedPickupServicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestorders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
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
        testOrder: TestOrderSchema.meta({
          description: 'The test order to create.',
        }).exactOptional(),
      }),
    )
    .output(OrdersCreateTestOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdAdvance: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
      }),
    )
    .output(OrdersAdvanceTestOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdCancelByCustomer: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        orderId: z.string(),
        reason: z
          .string()
          .meta({
            description:
              'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
          })
          .exactOptional(),
      }),
    )
    .output(OrdersCancelTestOrderByCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdTestordertemplatesTemplateName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        merchantId: z.string(),
        templateName: z.enum([
          'TEMPLATE1',
          'TEMPLATE2',
          'TEMPLATE1A',
          'TEMPLATE1B',
          'TEMPLATE3',
          'TEMPLATE4',
        ]),
        country: z.string().exactOptional(),
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
