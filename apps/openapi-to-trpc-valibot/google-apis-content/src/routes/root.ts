import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cssGroupId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCssesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssGroupIdCssesCssDomainId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cssGroupId: v.string(),
        cssDomainId: v.string(),
      }),
    )
    .output(CssSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssGroupIdCssesCssDomainIdUpdatelabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cssGroupId: v.string(),
        cssDomainId: v.string(),
        labelIds: v.optional(v.pipe(v.array(v.string()), v.description('The list of label IDs.'))),
      }),
    )
    .output(CssSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        label: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        view: v.optional(v.picklist(['MERCHANT', 'CSS'])),
      }),
    )
    .output(AccountsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccounts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountManagement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        adsLinks: v.optional(
          v.pipe(
            v.array(AccountAdsLinkSchema),
            v.description(
              'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
            ),
          ),
        ),
        adultContent: v.optional(
          v.pipe(v.boolean(), v.description('Indicates whether the merchant sells adult content.')),
        ),
        automaticImprovements: v.optional(
          v.pipe(
            AccountAutomaticImprovementsSchema,
            v.description(
              'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
            ),
          ),
        ),
        automaticLabelIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Automatically created label IDs that are assigned to the account by CSS Center.',
            ),
          ),
        ),
        businessInformation: v.optional(
          v.pipe(
            AccountBusinessInformationSchema,
            v.description('The business information of the account.'),
          ),
        ),
        conversionSettings: v.optional(
          v.pipe(
            AccountConversionSettingsSchema,
            v.description('Settings for conversion tracking.'),
          ),
        ),
        cssId: v.optional(v.pipe(v.string(), v.description('ID of CSS the account belongs to.'))),
        googleMyBusinessLink: v.optional(
          v.pipe(
            AccountGoogleMyBusinessLinkSchema,
            v.description(
              'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Required. 64-bit Merchant Center account ID.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
            ),
          ),
        ),
        labelIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Manually created label IDs that are assigned to the account by CSS.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Display name for the account.')),
        ),
        sellerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Client-specific, locally-unique, internal ID for the child account.'),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(AccountUserSchema),
            v.description(
              'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
            ),
          ),
        ),
        websiteUrl: v.optional(v.pipe(v.string(), v.description("The merchant's website."))),
        youtubeChannelLinks: v.optional(
          v.pipe(
            v.array(AccountYouTubeChannelLinkSchema),
            v.description(
              'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
            ),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        view: v.optional(v.picklist(['MERCHANT', 'CSS'])),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccountsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        accountManagement: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. How the account is managed. Acceptable values are: - "`manual`" - "`automatic`" ',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        adsLinks: v.optional(
          v.pipe(
            v.array(AccountAdsLinkSchema),
            v.description(
              'Linked Ads accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the Ads interface or through the Google Ads API. To delete an active link, or to cancel a link request, remove it from the list.',
            ),
          ),
        ),
        adultContent: v.optional(
          v.pipe(v.boolean(), v.description('Indicates whether the merchant sells adult content.')),
        ),
        automaticImprovements: v.optional(
          v.pipe(
            AccountAutomaticImprovementsSchema,
            v.description(
              'The automatic improvements of the account can be used to automatically update items, improve images and shipping. Each section inside AutomaticImprovements is updated separately.',
            ),
          ),
        ),
        automaticLabelIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Automatically created label IDs that are assigned to the account by CSS Center.',
            ),
          ),
        ),
        businessInformation: v.optional(
          v.pipe(
            AccountBusinessInformationSchema,
            v.description('The business information of the account.'),
          ),
        ),
        conversionSettings: v.optional(
          v.pipe(
            AccountConversionSettingsSchema,
            v.description('Settings for conversion tracking.'),
          ),
        ),
        cssId: v.optional(v.pipe(v.string(), v.description('ID of CSS the account belongs to.'))),
        googleMyBusinessLink: v.optional(
          v.pipe(
            AccountGoogleMyBusinessLinkSchema,
            v.description(
              'The Business Profile which is linked or in the process of being linked with the Merchant Center account.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Required. 64-bit Merchant Center account ID.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`".',
            ),
          ),
        ),
        labelIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Manually created label IDs that are assigned to the account by CSS.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Display name for the account.')),
        ),
        sellerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Client-specific, locally-unique, internal ID for the child account.'),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(AccountUserSchema),
            v.description(
              'Users with access to the account. Every account (except for subaccounts) must have at least one admin user.',
            ),
          ),
        ),
        websiteUrl: v.optional(v.pipe(v.string(), v.description("The merchant's website."))),
        youtubeChannelLinks: v.optional(
          v.pipe(
            v.array(AccountYouTubeChannelLinkSchema),
            v.description(
              'Linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
            ),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdAccountsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        force: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdClaimwebsite: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        overwrite: v.optional(v.boolean()),
      }),
    )
    .output(AccountsClaimWebsiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdLink: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Action to perform for this link. The `"request"` action is only available to select merchants. Acceptable values are: - "`approve`" - "`remove`" - "`request`" ',
            ),
          ),
        ),
        eCommercePlatformLinkInfo: v.optional(
          v.pipe(
            ECommercePlatformLinkInfoSchema,
            v.description('Additional information required for `eCommercePlatform` link type.'),
          ),
        ),
        linkType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" - "`paymentServiceProvider`" ',
            ),
          ),
        ),
        linkedAccountId: v.optional(
          v.pipe(v.string(), v.description('The ID of the linked account.')),
        ),
        paymentServiceProviderLinkInfo: v.optional(
          v.pipe(
            PaymentServiceProviderLinkInfoSchema,
            v.description(
              'Additional information required for `paymentServiceProvider` link type.',
            ),
          ),
        ),
        services: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              ' Acceptable values are: - "`shoppingAdsProductManagement`" - "`shoppingActionsProductManagement`" - "`shoppingActionsOrderManagement`" - "`paymentProcessing`" ',
            ),
          ),
        ),
      }),
    )
    .output(AccountsLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountsAccountIdListlinks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AccountsListLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdRequestphoneverification: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Language code [IETF BCP 47 syntax](https://tools.ietf.org/html/bcp47) (for example, en-US). Language code is used to provide localized `SMS` and `PHONE_CALL`. Default language used is en-US if not provided.',
            ),
          ),
        ),
        phoneNumber: v.optional(v.pipe(v.string(), v.description('Phone number to be verified.'))),
        phoneRegionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Two letter country code for the phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
            ),
          ),
        ),
        phoneVerificationMethod: v.optional(
          v.pipe(
            v.picklist(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL']),
            v.description('Verification method to receive verification code.'),
          ),
        ),
      }),
    )
    .output(RequestPhoneVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdUpdatelabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        labelIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The IDs of labels that should be assigned to the account.'),
          ),
        ),
      }),
    )
    .output(AccountsUpdateLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdAccountsAccountIdVerifyphonenumber: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        phoneVerificationMethod: v.optional(
          v.pipe(
            v.picklist(['PHONE_VERIFICATION_METHOD_UNSPECIFIED', 'SMS', 'PHONE_CALL']),
            v.description('Verification method used to receive verification code.'),
          ),
        ),
        verificationCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The verification code that was sent to the phone number for validation.',
            ),
          ),
        ),
        verificationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The verification ID returned by `requestphoneverification`.'),
          ),
        ),
      }),
    )
    .output(VerifyPhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatuses: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        destinations: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AccountstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccountstatusesAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        destinations: v.optional(v.array(v.string())),
      }),
    )
    .output(AccountStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttax: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AccounttaxListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdAccounttaxAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
      }),
    )
    .output(AccountTaxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdAccounttaxAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#accountTax`".',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(AccountTaxTaxRuleSchema),
            v.description(
              'Tax rules. Updating the tax rules will enable "US" taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
            ),
          ),
        ),
      }),
    )
    .output(AccountTaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.string(),
      }),
    )
    .output(BuyOnGoogleProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdBuyongoogleprogramsRegionCode: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.string(),
        updateMask: v.optional(v.string()),
        businessModel: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'BUSINESS_MODEL_UNSPECIFIED',
                'MANUFACTURER',
                'IMPORTER',
                'RESELLER',
                'OTHER',
              ]),
            ),
            v.description('The business models in which merchant participates.'),
          ),
        ),
        customerServicePendingEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The customer service pending email. After verification this field becomes empty.',
            ),
          ),
        ),
        customerServicePendingPhoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pending phone number specified for BuyOnGoogle program. It might be different than account level phone number. In order to update this field the customer_service_pending_phone_region_code must also be set. After verification this field becomes empty.',
            ),
          ),
        ),
        customerServicePendingPhoneRegionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Two letter country code for the pending phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes. In order to update this field the customer_service_pending_phone_number must also be set. After verification this field becomes empty.',
            ),
          ),
        ),
        customerServiceVerifiedEmail: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The customer service verified email.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerServiceVerifiedPhoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The verified phone number specified for BuyOnGoogle program. It might be different than account level phone number.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerServiceVerifiedPhoneRegionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Two letter country code for the verified phone number, for example `CA` for Canadian numbers. See the [ISO 3166-1 alpha-2](https://wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements) officially assigned codes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        onlineSalesChannel: v.optional(
          v.pipe(
            v.picklist([
              'ONLINE_SALES_CHANNEL_UNSPECIFIED',
              'GOOGLE_EXCLUSIVE',
              'GOOGLE_AND_OTHER_WEBSITES',
            ]),
            v.description('The channels through which the merchant is selling.'),
          ),
        ),
        participationStage: v.optional(
          v.pipe(
            v.picklist([
              'PROGRAM_PARTICIPATION_STAGE_UNSPECIFIED',
              'NOT_ELIGIBLE',
              'ELIGIBLE',
              'ONBOARDING',
              'ELIGIBLE_FOR_REVIEW',
              'PENDING_REVIEW',
              'REVIEW_DISAPPROVED',
              'ACTIVE',
              'PAUSED',
            ]),
            v.description('Output only. The current participation stage for the program.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(BuyOnGoogleProgramStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeActivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeOnboard: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.string(),
        customerServiceEmail: v.optional(
          v.pipe(v.string(), v.description('The customer service email.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodePause: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdBuyongoogleprogramsRegionCodeRequestreview: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollections: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdCollections: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        customLabel0: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns. [Custom label](https://support.google.com/merchants/answer/9674217)',
            ),
          ),
        ),
        customLabel1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            ),
          ),
        ),
        customLabel2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            ),
          ),
        ),
        customLabel3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            ),
          ),
        ),
        customLabel4: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Label that you assign to a collection to help organize bidding and reporting in Shopping campaigns.',
            ),
          ),
        ),
        featuredProduct: v.optional(
          v.pipe(
            v.array(CollectionFeaturedProductSchema),
            v.description(
              'This identifies one or more products associated with the collection. Used as a lookup to the corresponding product ID in your product feeds. Provide a maximum of 100 featuredProduct (for collections). Provide up to 10 featuredProduct (for Shoppable Images only) with ID and X and Y coordinates. [featured_product attribute](https://support.google.com/merchants/answer/9703736)',
            ),
          ),
        ),
        headline: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Your collection's name. [headline attribute](https://support.google.com/merchants/answer/9673580)",
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The REST ID of the collection. Content API methods that operate on collections take this as their collectionId parameter. The REST ID for a collection is of the form collectionId. [id attribute](https://support.google.com/merchants/answer/9649290)',
            ),
          ),
        ),
        imageLink: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The URL of a collection’s image. [image_link attribute](https://support.google.com/merchants/answer/9703236)',
            ),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language of a collection and the language of any featured products linked to the collection. [language attribute](https://support.google.com/merchants/answer/9673781)',
            ),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A collection’s landing page. URL directly linking to your collection's page on your website. [link attribute](https://support.google.com/merchants/answer/9673983)",
            ),
          ),
        ),
        mobileLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A collection’s mobile-optimized landing page when you have a different URL for mobile and desktop traffic. [mobile_link attribute](https://support.google.com/merchants/answer/9646123)',
            ),
          ),
        ),
        productCountry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[product_country attribute](https://support.google.com/merchants/answer/9674155)',
            ),
          ),
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionsCollectionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        collectionId: v.string(),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdCollectionsCollectionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        collectionId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatuses: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCollectionStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdCollectionstatusesCollectionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        collectionId: v.string(),
      }),
    )
    .output(CollectionStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
      }),
    )
    .output(ListConversionSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        conversionSourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Generated by the Content API upon creation of a new `ConversionSource`. Format: [a-z]{4}:.+ The four characters before the colon represent the type of conversio source. Content after the colon represents the ID of the conversion source within that type. The ID of two different conversion sources might be the same across different types. The following type prefixes are supported: - galk: For GoogleAnalyticsLink sources. - mcdn: For MerchantCenterDestination sources.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        googleAnalyticsLink: v.optional(
          v.pipe(
            GoogleAnalyticsLinkSchema,
            v.description(
              'Immutable. Conversion Source of type "Link to Google Analytics Property".',
            ),
          ),
        ),
        merchantCenterDestination: v.optional(
          v.pipe(
            MerchantCenterDestinationSchema,
            v.description('Conversion Source of type "Merchant Center Tag Destination".'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING']),
            v.description(
              "Output only. Current state of this conversion source. Can't be edited through the API.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ConversionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        conversionSourceId: v.string(),
      }),
    )
    .output(ConversionSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        conversionSourceId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdConversionsourcesConversionSourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        conversionSourceId: v.string(),
        updateMask: v.optional(v.string()),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when an archived conversion source becomes permanently deleted and is no longer available to undelete.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        googleAnalyticsLink: v.optional(
          v.pipe(
            GoogleAnalyticsLinkSchema,
            v.description(
              'Immutable. Conversion Source of type "Link to Google Analytics Property".',
            ),
          ),
        ),
        merchantCenterDestination: v.optional(
          v.pipe(
            MerchantCenterDestinationSchema,
            v.description('Conversion Source of type "Merchant Center Tag Destination".'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED', 'PENDING']),
            v.description(
              "Output only. Current state of this conversion source. Can't be edited through the API.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ConversionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdConversionsourcesConversionSourceIdUndelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        conversionSourceId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeeds: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(DatafeedsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeeds: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        attributeLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            ),
          ),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
            ),
          ),
        ),
        fetchSchedule: v.optional(
          v.pipe(DatafeedFetchScheduleSchema, v.description('Fetch schedule for the feed file.')),
        ),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The filename of the feed. All feeds must have a unique file name.',
            ),
          ),
        ),
        format: v.optional(v.pipe(DatafeedFormatSchema, v.description('Format of the feed file.'))),
        id: v.optional(
          v.pipe(v.string(), v.description('Required for update. The ID of the data feed.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for insert. A descriptive name of the data feed.'),
          ),
        ),
        targets: v.optional(
          v.pipe(
            v.array(DatafeedTargetSchema),
            v.description(
              'The targets this feed should apply to (country, language, destinations).',
            ),
          ),
        ),
      }),
    )
    .output(DatafeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        datafeedId: v.string(),
      }),
    )
    .output(DatafeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        datafeedId: v.string(),
        attributeLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            ),
          ),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The type of data feed. For product inventory feeds, only feeds for local stores, not online stores, are supported. Acceptable values are: - "`local products`" - "`product inventory`" - "`products`" ',
            ),
          ),
        ),
        fetchSchedule: v.optional(
          v.pipe(DatafeedFetchScheduleSchema, v.description('Fetch schedule for the feed file.')),
        ),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The filename of the feed. All feeds must have a unique file name.',
            ),
          ),
        ),
        format: v.optional(v.pipe(DatafeedFormatSchema, v.description('Format of the feed file.'))),
        id: v.optional(
          v.pipe(v.string(), v.description('Required for update. The ID of the data feed.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#datafeed`"',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for insert. A descriptive name of the data feed.'),
          ),
        ),
        targets: v.optional(
          v.pipe(
            v.array(DatafeedTargetSchema),
            v.description(
              'The targets this feed should apply to (country, language, destinations).',
            ),
          ),
        ),
      }),
    )
    .output(DatafeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdDatafeedsDatafeedId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        datafeedId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdDatafeedsDatafeedIdFetchNow: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        datafeedId: v.string(),
      }),
    )
    .output(DatafeedsFetchNowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatuses: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(DatafeedstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdDatafeedstatusesDatafeedId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        datafeedId: v.string(),
        country: v.optional(v.string()),
        feedLabel: v.optional(v.string()),
        language: v.optional(v.string()),
      }),
    )
    .output(DatafeedStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdFreelistingsprogram: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(FreeListingsProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdFreelistingsprogramRequestreview: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LiasettingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
      }),
    )
    .output(LiaSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdLiasettingsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        countrySettings: v.optional(
          v.pipe(
            v.array(LiaCountrySettingsSchema),
            v.description('The LIA settings for each country.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#liaSettings`"',
            ),
          ),
        ),
      }),
    )
    .output(LiaSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdLiasettingsAccountIdAccessiblegmbaccounts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
      }),
    )
    .output(LiasettingsGetAccessibleGmbAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestgmbaccess: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        gmbEmail: v.string(),
      }),
    )
    .output(LiasettingsRequestGmbAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        country: v.string(),
      }),
    )
    .output(LiasettingsRequestInventoryVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetinventoryverificationcontact: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        country: v.string(),
        language: v.string(),
        contactName: v.string(),
        contactEmail: v.string(),
      }),
    )
    .output(LiasettingsSetInventoryVerificationContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdLiasettingsAccountIdSetposdataprovider: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        country: v.string(),
        posDataProviderId: v.optional(v.string()),
        posExternalAccountId: v.optional(v.string()),
      }),
    )
    .output(LiasettingsSetPosDataProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateChargeInvoice: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        invoiceId: v.optional(
          v.pipe(v.string(), v.description('[required] The ID of the invoice.')),
        ),
        invoiceSummary: v.optional(
          v.pipe(InvoiceSummarySchema, v.description('[required] Invoice summary.')),
        ),
        lineItemInvoices: v.optional(
          v.pipe(
            v.array(ShipmentInvoiceLineItemInvoiceSchema),
            v.description('[required] Invoice details per line item.'),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[required] The ID of the operation, unique across all operations for a given order.',
            ),
          ),
        ),
        shipmentGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[required] ID of the shipment group. It is assigned by the merchant in the `shipLineItems` method and is used to group multiple line items that have the same kind of shipping charges.',
            ),
          ),
        ),
      }),
    )
    .output(OrderinvoicesCreateChargeInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderinvoicesOrderIdCreateRefundInvoice: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        invoiceId: v.optional(
          v.pipe(v.string(), v.description('[required] The ID of the invoice.')),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[required] The ID of the operation, unique across all operations for a given order.',
            ),
          ),
        ),
        refundOnlyOption: v.optional(
          v.pipe(
            OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceRefundOptionSchema,
            v.description(
              'Option to create a refund-only invoice. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
            ),
          ),
        ),
        returnOption: v.optional(
          v.pipe(
            OrderinvoicesCustomBatchRequestEntryCreateRefundInvoiceReturnOptionSchema,
            v.description(
              'Option to create an invoice for a refund and mark all items within the invoice as returned. Exactly one of `refundOnlyOption` or `returnOption` must be provided.',
            ),
          ),
        ),
        shipmentInvoices: v.optional(
          v.pipe(
            v.array(ShipmentInvoiceSchema),
            v.description('Invoice details for different shipment groups.'),
          ),
        ),
      }),
    )
    .output(OrderinvoicesCreateRefundInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursements: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        disbursementEndDate: v.optional(v.string()),
        disbursementStartDate: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(OrderreportsListDisbursementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreportsDisbursementsDisbursementIdTransactions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        disbursementId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        transactionEndDate: v.optional(v.string()),
        transactionStartDate: v.optional(v.string()),
      }),
    )
    .output(OrderreportsListTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        acknowledged: v.optional(v.boolean()),
        createdEndDate: v.optional(v.string()),
        createdStartDate: v.optional(v.string()),
        googleOrderIds: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        orderBy: v.optional(v.picklist(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC'])),
        pageToken: v.optional(v.string()),
        shipmentStates: v.optional(
          v.array(v.picklist(['NEW', 'SHIPPED', 'COMPLETED', 'UNDELIVERABLE', 'PENDING'])),
        ),
        shipmentStatus: v.optional(v.array(v.picklist(['NEW', 'IN_PROGRESS', 'PROCESSED']))),
        shipmentTrackingNumbers: v.optional(v.array(v.string())),
        shipmentTypes: v.optional(
          v.array(v.picklist(['BY_MAIL', 'RETURNLESS', 'CONTACT_CUSTOMER_SUPPORT'])),
        ),
      }),
    )
    .output(OrderreturnsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsCreateOrderReturn: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        lineItems: v.optional(
          v.pipe(
            v.array(OrderreturnsLineItemSchema),
            v.description('The list of line items to return.'),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        orderId: v.optional(v.pipe(v.string(), v.description('The ID of the order.'))),
        returnMethodType: v.optional(
          v.pipe(v.string(), v.description('The way of the package being returned.')),
        ),
      }),
    )
    .output(OrderreturnsCreateOrderReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrderreturnsReturnId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnId: v.string(),
      }),
    )
    .output(MerchantOrderReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdAcknowledge: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnId: v.string(),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[required] The ID of the operation, unique across all operations for a given order return.',
            ),
          ),
        ),
      }),
    )
    .output(OrderreturnsAcknowledgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdLabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnId: v.string(),
        carrier: v.optional(v.pipe(v.string(), v.description('Name of the carrier.'))),
        labelUri: v.optional(
          v.pipe(v.string(), v.description('The URL for the return shipping label in PDF format')),
        ),
        trackingId: v.optional(
          v.pipe(v.string(), v.description('The tracking id of this return label.')),
        ),
      }),
    )
    .output(ReturnShippingLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrderreturnsReturnIdProcess: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnId: v.string(),
        fullChargeReturnShippingCost: v.optional(
          v.pipe(v.boolean(), v.description('Option to charge the customer return shipping cost.')),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[required] The ID of the operation, unique across all operations for a given order return.',
            ),
          ),
        ),
        refundShippingFee: v.optional(
          v.pipe(
            OrderreturnsRefundOperationSchema,
            v.description('Refunds for original shipping fee.'),
          ),
        ),
        returnItems: v.optional(
          v.pipe(
            v.array(OrderreturnsReturnItemSchema),
            v.description('The list of items to return.'),
          ),
        ),
      }),
    )
    .output(OrderreturnsProcessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        acknowledged: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        placedDateEnd: v.optional(v.string()),
        placedDateStart: v.optional(v.string()),
        statuses: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(OrdersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdAcknowledge: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
      }),
    )
    .output(OrdersAcknowledgeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
      }),
    )
    .output(OrdersCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCancelLineItem: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the line item to cancel. Either lineItemId or productId is required.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product to cancel. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            ),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('The quantity to cancel.'),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`failedToCaptureFunds`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
      }),
    )
    .output(OrdersCancelLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdCaptureOrder: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
      }),
    )
    .output(CaptureOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdInStoreRefundLineItem: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the line item to return. Either lineItemId or productId is required.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        priceAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. Required.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            ),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('The quantity to return and refund.'),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
        taxAmount: v.optional(
          v.pipe(PriceSchema, v.description('The amount of tax to be refunded. Required.')),
        ),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefunditem: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        items: v.optional(
          v.pipe(
            v.array(OrdersCustomBatchRequestEntryRefundItemItemSchema),
            v.description(
              'The items that are refunded. Either Item or Shipping must be provided in the request.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the refund. Acceptable values are: - "`shippingCostAdjustment`" - "`priceAdjustment`" - "`taxAdjustment`" - "`feeAdjustment`" - "`courtesyAdjustment`" - "`adjustment`" - "`customerCancelled`" - "`noInventory`" - "`productNotAsDescribed`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" - "`lateShipmentCredit`" - "`deliveredLateByCarrier`" - "`productArrivedDamaged`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
        shipping: v.optional(
          v.pipe(
            OrdersCustomBatchRequestEntryRefundItemShippingSchema,
            v.description(
              'The refund on shipping. Optional, but either Item or Shipping must be provided in the request.',
            ),
          ),
        ),
      }),
    )
    .output(OrdersRefundItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefundorder: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        amount: v.optional(
          v.pipe(
            MonetaryAmountSchema,
            v.description(
              'The amount that is refunded. If this is not the first refund for the order, this should be the newly refunded amount.',
            ),
          ),
        ),
        fullRefund: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the full order will be refunded, including shipping. If this is true, amount shouldn't be provided and will be ignored.",
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the refund. Acceptable values are: - "`courtesyAdjustment`" - "`other`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
      }),
    )
    .output(OrdersRefundOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRejectReturnLineItem: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the line item to return. Either lineItemId or productId is required.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            ),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('The quantity to return and refund.'),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the return. Acceptable values are: - "`damagedOrUsed`" - "`missingComponent`" - "`notEligible`" - "`other`" - "`outOfReturnWindow`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
      }),
    )
    .output(OrdersRejectReturnLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdReturnRefundLineItem: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the line item to return. Either lineItemId or productId is required.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        priceAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'The amount to be refunded. This may be pre-tax or post-tax depending on the location of the order. If omitted, refundless return is assumed.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product to return. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            ),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('The quantity to return and refund. Quantity is required.'),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
        taxAmount: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'The amount of tax to be refunded. Optional, but if filled, then priceAmount must be set. Calculated automatically if not provided.',
            ),
          ),
        ),
      }),
    )
    .output(OrdersReturnRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdSetLineItemMetadata: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        annotations: v.optional(v.array(OrderMerchantProvidedAnnotationSchema)),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the line item to set metadata. Either lineItemId or productId is required.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            ),
          ),
        ),
      }),
    )
    .output(OrdersSetLineItemMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdShipLineItems: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        lineItems: v.optional(
          v.pipe(
            v.array(OrderShipmentLineItemShipmentSchema),
            v.description('Line items to ship.'),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        shipmentGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the shipment group. Required for orders that use the orderinvoices service.',
            ),
          ),
        ),
        shipmentInfos: v.optional(
          v.pipe(
            v.array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema),
            v.description(
              'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
            ),
          ),
        ),
      }),
    )
    .output(OrdersShipLineItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdTestreturn: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        items: v.optional(
          v.pipe(
            v.array(OrdersCustomBatchRequestEntryCreateTestReturnReturnItemSchema),
            v.description('Returned items.'),
          ),
        ),
      }),
    )
    .output(OrdersCreateTestReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateLineItemShippingDetails: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        deliverByDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
            ),
          ),
        ),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the line item to set metadata. Either lineItemId or productId is required.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the product to set metadata. This is the REST ID used in the products service. Either lineItemId or productId is required.',
            ),
          ),
        ),
        shipByDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can't be a date in the past.",
            ),
          ),
        ),
      }),
    )
    .output(OrdersUpdateLineItemShippingDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateMerchantOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        merchantOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The merchant order id to be assigned to the order. Must be unique per merchant.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
      }),
    )
    .output(OrdersUpdateMerchantOrderIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdUpdateShipment: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        carrier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The carrier handling the shipment. Not updated if missing. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
            ),
          ),
        ),
        deliveryDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date on which the shipment has been delivered, in ISO 8601 format. Optional and can be provided only if `status` is `delivered`.',
            ),
          ),
        ),
        lastPickupDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date after which the pickup will expire, in ISO 8601 format. Required only when order is buy-online-pickup-in-store(BOPIS) and `status` is `ready for pickup`.',
            ),
          ),
        ),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
          ),
        ),
        readyPickupDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date on which the shipment has been ready for pickup, in ISO 8601 format. Optional and can be provided only if `status` is `ready for pickup`.',
            ),
          ),
        ),
        scheduledDeliveryDetails: v.optional(
          v.pipe(
            OrdersCustomBatchRequestEntryUpdateShipmentScheduledDeliveryDetailsSchema,
            v.description('Delivery details of the shipment if scheduling is needed.'),
          ),
        ),
        shipmentId: v.optional(v.pipe(v.string(), v.description('The ID of the shipment.'))),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'New status for the shipment. Not updated if missing. Acceptable values are: - "`delivered`" - "`undeliverable`" - "`readyForPickup`" ',
            ),
          ),
        ),
        trackingId: v.optional(
          v.pipe(
            v.string(),
            v.description('The tracking ID for the shipment. Not updated if missing.'),
          ),
        ),
        undeliveredDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date on which the shipment has been undeliverable, in ISO 8601 format. Optional and can be provided only if `status` is `undeliverable`.',
            ),
          ),
        ),
      }),
    )
    .output(OrdersUpdateShipmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdOrdersbymerchantidMerchantOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        merchantOrderId: v.string(),
      }),
    )
    .output(OrdersGetByMerchantOrderIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdertrackingsignals: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        customerShippingFee: v.optional(
          v.pipe(
            PriceAmountSchema,
            v.description(
              'The shipping fee of the order; this value should be set to zero in the case of free shipping.',
            ),
          ),
        ),
        deliveryPostalCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The delivery postal code, as a continuous string without spaces or dashes, e.g. "95016". This field will be anonymized in returned OrderTrackingSignal creation response.',
            ),
          ),
        ),
        deliveryRegionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The [CLDR territory code] (http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) for the shipping destination.',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(OrderTrackingSignalLineItemDetailsSchema),
            v.description('Information about line items in the order.'),
          ),
        ),
        orderCreatedTime: v.optional(
          v.pipe(
            DateTimeSchema,
            v.description(
              'Required. The time when the order was created on the merchant side. Include the year and timezone string, if available.',
            ),
          ),
        ),
        orderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The ID of the order on the merchant side. This field will be hashed in returned OrderTrackingSignal creation response.',
            ),
          ),
        ),
        orderTrackingSignalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The ID that uniquely identifies this order tracking signal.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        shipmentLineItemMapping: v.optional(
          v.pipe(
            v.array(OrderTrackingSignalShipmentLineItemMappingSchema),
            v.description('The mapping of the line items to the shipment information.'),
          ),
        ),
        shippingInfo: v.optional(
          v.pipe(
            v.array(OrderTrackingSignalShippingInfoSchema),
            v.description('The shipping information for the order.'),
          ),
        ),
      }),
    )
    .output(OrderTrackingSignalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdInventory: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        targetMerchantId: v.string(),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The two-letter ISO 639-1 language code for the item.'),
          ),
        ),
        gtin: v.optional(v.pipe(v.string(), v.description('Global Trade Item Number.'))),
        itemId: v.optional(
          v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
        ),
        price: v.optional(
          v.pipe(PriceSchema, v.description('Required. The current price of the item.')),
        ),
        quantity: v.optional(
          v.pipe(v.string(), v.description('Required. The available quantity of the item.')),
        ),
        storeCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
            ),
          ),
        ),
        targetCountry: v.optional(
          v.pipe(v.string(), v.description('Required. The CLDR territory code for the item.')),
        ),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The inventory timestamp, in ISO 8601 format.'),
          ),
        ),
      }),
    )
    .output(PosInventoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdSale: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        targetMerchantId: v.string(),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The two-letter ISO 639-1 language code for the item.'),
          ),
        ),
        gtin: v.optional(v.pipe(v.string(), v.description('Global Trade Item Number.'))),
        itemId: v.optional(
          v.pipe(v.string(), v.description('Required. A unique identifier for the item.')),
        ),
        price: v.optional(v.pipe(PriceSchema, v.description('Required. The price of the item.'))),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The relative change of the available quantity. Negative for items returned.',
            ),
          ),
        ),
        saleId: v.optional(
          v.pipe(v.string(), v.description('A unique ID to group items from the same sale event.')),
        ),
        storeCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted through the API or the code of the store in a Business Profile.",
            ),
          ),
        ),
        targetCountry: v.optional(
          v.pipe(v.string(), v.description('Required. The CLDR territory code for the item.')),
        ),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The inventory timestamp, in ISO 8601 format.'),
          ),
        ),
      }),
    )
    .output(PosSaleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        targetMerchantId: v.string(),
      }),
    )
    .output(PosListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPosTargetMerchantIdStore: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        targetMerchantId: v.string(),
        gcidCategory: v.optional(
          v.pipe(v.array(v.string()), v.description('The business type of the store.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#posStore`"',
            ),
          ),
        ),
        phoneNumber: v.optional(v.pipe(v.string(), v.description('The store phone number.'))),
        placeId: v.optional(
          v.pipe(v.string(), v.description('The Google Place Id of the store location.')),
        ),
        storeAddress: v.optional(
          v.pipe(v.string(), v.description('Required. The street address of the store.')),
        ),
        storeCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. A store identifier that is unique for the given merchant.'),
          ),
        ),
        storeName: v.optional(v.pipe(v.string(), v.description('The merchant or store name.'))),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('The website url for the store or merchant.')),
        ),
      }),
    )
    .output(PosStoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        targetMerchantId: v.string(),
        storeCode: v.string(),
      }),
    )
    .output(PosStoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdPosTargetMerchantIdStoreStoreCode: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        targetMerchantId: v.string(),
        storeCode: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductdeliverytime: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        areaDeliveryTimes: v.optional(
          v.pipe(
            v.array(ProductDeliveryTimeAreaDeliveryTimeSchema),
            v.description(
              'Required. A set of associations between `DeliveryArea` and `DeliveryTime` entries. The total number of `areaDeliveryTimes` can be at most 100.',
            ),
          ),
        ),
        productId: v.optional(
          v.pipe(ProductIdSchema, v.description('Required. The `id` of the product.')),
        ),
      }),
    )
    .output(ProductDeliveryTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
      }),
    )
    .output(ProductDeliveryTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductdeliverytimeProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProducts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ProductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProducts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        feedId: v.optional(v.string()),
        additionalImageLinks: v.optional(
          v.pipe(v.array(v.string()), v.description('Additional URLs of images of the item.')),
        ),
        additionalSizeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
            ),
          ),
        ),
        adsGrouping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
            ),
          ),
        ),
        adsLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Similar to ads_grouping, but only works on CPC.'),
          ),
        ),
        adsRedirect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
            ),
          ),
        ),
        adult: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Should be set to true if the item is targeted towards adults.'),
          ),
        ),
        ageGroup: v.optional(v.pipe(v.string(), v.description('Target age group of the item.'))),
        availability: v.optional(
          v.pipe(v.string(), v.description('Availability status of the item.')),
        ),
        availabilityDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
            ),
          ),
        ),
        brand: v.optional(v.pipe(v.string(), v.description('Brand of the item.'))),
        canonicalLink: v.optional(
          v.pipe(
            v.string(),
            v.description("URL for the canonical version of your item's landing page."),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
            ),
          ),
        ),
        color: v.optional(v.pipe(v.string(), v.description('Color of the item.'))),
        condition: v.optional(v.pipe(v.string(), v.description('Condition or state of the item.'))),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The two-letter ISO 639-1 language code for the item.'),
          ),
        ),
        costOfGoodsSold: v.optional(
          v.pipe(
            PriceSchema,
            v.description('Cost of goods sold. Used for gross profit reporting.'),
          ),
        ),
        customAttributes: v.optional(
          v.pipe(
            v.array(CustomAttributeSchema),
            v.description(
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
            ),
          ),
        ),
        customLabel0: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 0 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 1 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 2 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 3 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 4 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the item.'))),
        displayAdsId: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier for an item for dynamic remarketing campaigns.'),
          ),
        ),
        displayAdsLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "URL directly to your item's landing page for dynamic remarketing campaigns.",
            ),
          ),
        ),
        displayAdsSimilarIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Advertiser-specified recommendations.')),
        ),
        displayAdsTitle: v.optional(
          v.pipe(v.string(), v.description('Title of an item for dynamic remarketing campaigns.')),
        ),
        displayAdsValue: v.optional(
          v.pipe(v.number(), v.description('Offer margin for dynamic remarketing campaigns.')),
        ),
        energyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
          ),
        ),
        excludedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
            ),
          ),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
            ),
          ),
        ),
        externalSellerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
            ),
          ),
        ),
        feedLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
            ),
          ),
        ),
        gender: v.optional(v.pipe(v.string(), v.description('Target gender of the item.'))),
        googleProductCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
            ),
          ),
        ),
        gtin: v.optional(
          v.pipe(v.string(), v.description('Global Trade Item Number (GTIN) of the item.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
            ),
          ),
        ),
        identifierExists: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
            ),
          ),
        ),
        imageLink: v.optional(v.pipe(v.string(), v.description('URL of an image of the item.'))),
        includedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
            ),
          ),
        ),
        installment: v.optional(
          v.pipe(
            InstallmentSchema,
            v.description('Number and amount of installments to pay for an item.'),
          ),
        ),
        isBundle: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
            ),
          ),
        ),
        itemGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description('Shared identifier for all variants of the same product.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
            ),
          ),
        ),
        lifestyleImageLinks: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
            ),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("URL directly linking to your item's page on your website."),
          ),
        ),
        linkTemplate: v.optional(
          v.pipe(v.string(), v.description('URL template for merchant hosted local storefront.')),
        ),
        loyaltyPoints: v.optional(
          v.pipe(
            LoyaltyPointsSchema,
            v.description(
              'Loyalty points that users receive after purchasing the item. Japan only.',
            ),
          ),
        ),
        material: v.optional(
          v.pipe(v.string(), v.description('The material of which the item is made.')),
        ),
        maxEnergyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
          ),
        ),
        maxHandlingTime: v.optional(
          v.pipe(v.string(), v.description('Maximal product handling time (in business days).')),
        ),
        minEnergyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
          ),
        ),
        minHandlingTime: v.optional(
          v.pipe(v.string(), v.description('Minimal product handling time (in business days).')),
        ),
        mobileLink: v.optional(
          v.pipe(
            v.string(),
            v.description("URL for the mobile-optimized version of your item's landing page."),
          ),
        ),
        mobileLinkTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL template for merchant hosted local storefront optimized for mobile devices.',
            ),
          ),
        ),
        mpn: v.optional(
          v.pipe(v.string(), v.description('Manufacturer Part Number (MPN) of the item.')),
        ),
        multipack: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of identical products in a merchant-defined multipack.'),
          ),
        ),
        offerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
            ),
          ),
        ),
        pattern: v.optional(
          v.pipe(v.string(), v.description("The item's pattern (for example, polka dots).")),
        ),
        pause: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
            ),
          ),
        ),
        pickupMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
            ),
          ),
        ),
        pickupSla: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
            ),
          ),
        ),
        price: v.optional(v.pipe(PriceSchema, v.description('Price of the item.'))),
        productDetails: v.optional(
          v.pipe(
            v.array(ProductProductDetailSchema),
            v.description('Technical specification or additional product details.'),
          ),
        ),
        productHeight: v.optional(
          v.pipe(
            ProductDimensionSchema,
            v.description(
              'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            ),
          ),
        ),
        productHighlights: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Bullet points describing the most relevant highlights of a product.'),
          ),
        ),
        productLength: v.optional(
          v.pipe(
            ProductDimensionSchema,
            v.description(
              'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            ),
          ),
        ),
        productTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Categories of the item (formatted as in product data specification).'),
          ),
        ),
        productWeight: v.optional(
          v.pipe(
            ProductWeightSchema,
            v.description(
              'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
            ),
          ),
        ),
        productWidth: v.optional(
          v.pipe(
            ProductDimensionSchema,
            v.description(
              'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            ),
          ),
        ),
        promotionIds: v.optional(
          v.pipe(v.array(v.string()), v.description('The unique ID of a promotion.')),
        ),
        salePrice: v.optional(
          v.pipe(PriceSchema, v.description('Advertised sale price of the item.')),
        ),
        salePriceEffectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date range during which the item is on sale (see product data specification ).',
            ),
          ),
        ),
        sellOnGoogleQuantity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The quantity of the product that is available for selling on Google. Supported only for online products.',
            ),
          ),
        ),
        shipping: v.optional(
          v.pipe(v.array(ProductShippingSchema), v.description('Shipping rules.')),
        ),
        shippingHeight: v.optional(
          v.pipe(ProductShippingDimensionSchema, v.description('Height of the item for shipping.')),
        ),
        shippingLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The shipping label of the product, used to group product in account-level shipping rules.',
            ),
          ),
        ),
        shippingLength: v.optional(
          v.pipe(ProductShippingDimensionSchema, v.description('Length of the item for shipping.')),
        ),
        shippingWeight: v.optional(
          v.pipe(ProductShippingWeightSchema, v.description('Weight of the item for shipping.')),
        ),
        shippingWidth: v.optional(
          v.pipe(ProductShippingDimensionSchema, v.description('Width of the item for shipping.')),
        ),
        shoppingAdsExcludedCountries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
            ),
          ),
        ),
        sizeSystem: v.optional(
          v.pipe(
            v.string(),
            v.description('System in which the size is specified. Recommended for apparel items.'),
          ),
        ),
        sizeType: v.optional(
          v.pipe(v.string(), v.description('The cut of the item. Recommended for apparel items.')),
        ),
        sizes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
            ),
          ),
        ),
        subscriptionCost: v.optional(
          v.pipe(
            ProductSubscriptionCostSchema,
            v.description(
              'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
            ),
          ),
        ),
        targetCountry: v.optional(
          v.pipe(
            v.string(),
            v.description("Required. The CLDR territory code for the item's country of sale."),
          ),
        ),
        taxCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
            ),
          ),
        ),
        taxes: v.optional(v.pipe(v.array(ProductTaxSchema), v.description('Tax information.'))),
        title: v.optional(v.pipe(v.string(), v.description('Title of the item.'))),
        transitTimeLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The transit time label of the product, used to group product in account-level transit time tables.',
            ),
          ),
        ),
        unitPricingBaseMeasure: v.optional(
          v.pipe(
            ProductUnitPricingBaseMeasureSchema,
            v.description('The preference of the denominator of the unit price.'),
          ),
        ),
        unitPricingMeasure: v.optional(
          v.pipe(
            ProductUnitPricingMeasureSchema,
            v.description('The measure and dimension of an item.'),
          ),
        ),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductsProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdProductsProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
        feedId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdProductsProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
        updateMask: v.optional(v.string()),
        additionalImageLinks: v.optional(
          v.pipe(v.array(v.string()), v.description('Additional URLs of images of the item.')),
        ),
        additionalSizeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Additional cut of the item. Used together with size_type to represent combined size types for apparel items.',
            ),
          ),
        ),
        adsGrouping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
            ),
          ),
        ),
        adsLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Similar to ads_grouping, but only works on CPC.'),
          ),
        ),
        adsRedirect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
            ),
          ),
        ),
        adult: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Should be set to true if the item is targeted towards adults.'),
          ),
        ),
        ageGroup: v.optional(v.pipe(v.string(), v.description('Target age group of the item.'))),
        availability: v.optional(
          v.pipe(v.string(), v.description('Availability status of the item.')),
        ),
        availabilityDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The day a pre-ordered product becomes available for delivery, in ISO 8601 format.',
            ),
          ),
        ),
        brand: v.optional(v.pipe(v.string(), v.description('Brand of the item.'))),
        canonicalLink: v.optional(
          v.pipe(
            v.string(),
            v.description("URL for the canonical version of your item's landing page."),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The item\'s channel (online or local). Acceptable values are: - "`local`" - "`online`" ',
            ),
          ),
        ),
        color: v.optional(v.pipe(v.string(), v.description('Color of the item.'))),
        condition: v.optional(v.pipe(v.string(), v.description('Condition or state of the item.'))),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The two-letter ISO 639-1 language code for the item.'),
          ),
        ),
        costOfGoodsSold: v.optional(
          v.pipe(
            PriceSchema,
            v.description('Cost of goods sold. Used for gross profit reporting.'),
          ),
        ),
        customAttributes: v.optional(
          v.pipe(
            v.array(CustomAttributeSchema),
            v.description(
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (for example, `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
            ),
          ),
        ),
        customLabel0: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 0 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 1 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 2 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 3 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        customLabel4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom label 4 for custom grouping of items in a Shopping campaign.'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the item.'))),
        displayAdsId: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier for an item for dynamic remarketing campaigns.'),
          ),
        ),
        displayAdsLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "URL directly to your item's landing page for dynamic remarketing campaigns.",
            ),
          ),
        ),
        displayAdsSimilarIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Advertiser-specified recommendations.')),
        ),
        displayAdsTitle: v.optional(
          v.pipe(v.string(), v.description('Title of an item for dynamic remarketing campaigns.')),
        ),
        displayAdsValue: v.optional(
          v.pipe(v.number(), v.description('Offer margin for dynamic remarketing campaigns.')),
        ),
        energyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
          ),
        ),
        excludedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of destinations to exclude for this target (corresponds to cleared check boxes in Merchant Center). Products that are excluded from all destinations for more than 7 days are automatically deleted.',
            ),
          ),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
            ),
          ),
        ),
        externalSellerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required for multi-seller accounts. Use this attribute if you're a marketplace uploading products for various sellers to your multi-seller account.",
            ),
          ),
        ),
        feedLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Feed label for the item. Either `targetCountry` or `feedLabel` is required. Must be less than or equal to 20 uppercase letters (A-Z), numbers (0-9), and dashes (-).',
            ),
          ),
        ),
        gender: v.optional(v.pipe(v.string(), v.description('Target gender of the item.'))),
        googleProductCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Google's category of the item (see [Google product taxonomy](https://support.google.com/merchants/answer/1705911)). When querying products, this field will contain the user provided value. There is currently no way to get back the auto assigned google product categories through the API.",
            ),
          ),
        ),
        gtin: v.optional(
          v.pipe(v.string(), v.description('Global Trade Item Number (GTIN) of the item.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product has one of the 2 forms channel:contentLanguage: targetCountry: offerId or channel:contentLanguage:feedLabel: offerId.',
            ),
          ),
        ),
        identifierExists: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'False when the item does not have unique product identifiers appropriate to its category, such as GTIN, MPN, and brand. Required according to the Unique Product Identifier Rules for all target countries except for Canada.',
            ),
          ),
        ),
        imageLink: v.optional(v.pipe(v.string(), v.description('URL of an image of the item.'))),
        includedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of destinations to include for this target (corresponds to checked check boxes in Merchant Center). Default destinations are always included unless provided in `excludedDestinations`.',
            ),
          ),
        ),
        installment: v.optional(
          v.pipe(
            InstallmentSchema,
            v.description('Number and amount of installments to pay for an item.'),
          ),
        ),
        isBundle: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the item is a merchant-defined bundle. A bundle is a custom grouping of different products sold by a merchant for a single price.',
            ),
          ),
        ),
        itemGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description('Shared identifier for all variants of the same product.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#product`"',
            ),
          ),
        ),
        lifestyleImageLinks: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Additional URLs of lifestyle images of the item. Used to explicitly identify images that showcase your item in a real-world context. See the Help Center article for more information.',
            ),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("URL directly linking to your item's page on your website."),
          ),
        ),
        linkTemplate: v.optional(
          v.pipe(v.string(), v.description('URL template for merchant hosted local storefront.')),
        ),
        loyaltyPoints: v.optional(
          v.pipe(
            LoyaltyPointsSchema,
            v.description(
              'Loyalty points that users receive after purchasing the item. Japan only.',
            ),
          ),
        ),
        material: v.optional(
          v.pipe(v.string(), v.description('The material of which the item is made.')),
        ),
        maxEnergyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
          ),
        ),
        maxHandlingTime: v.optional(
          v.pipe(v.string(), v.description('Maximal product handling time (in business days).')),
        ),
        minEnergyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description('The energy efficiency class as defined in EU directive 2010/30/EU.'),
          ),
        ),
        minHandlingTime: v.optional(
          v.pipe(v.string(), v.description('Minimal product handling time (in business days).')),
        ),
        mobileLink: v.optional(
          v.pipe(
            v.string(),
            v.description("URL for the mobile-optimized version of your item's landing page."),
          ),
        ),
        mobileLinkTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL template for merchant hosted local storefront optimized for mobile devices.',
            ),
          ),
        ),
        mpn: v.optional(
          v.pipe(v.string(), v.description('Manufacturer Part Number (MPN) of the item.')),
        ),
        multipack: v.optional(
          v.pipe(
            v.string(),
            v.description('The number of identical products in a merchant-defined multipack.'),
          ),
        ),
        offerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A unique identifier for the item. Leading and trailing whitespaces are stripped and multiple whitespaces are replaced by a single whitespace upon submission. Only valid unicode characters are accepted. See the products feed specification for details. *Note:* Content API methods that operate on products take the REST ID of the product, *not* this identifier.',
            ),
          ),
        ),
        pattern: v.optional(
          v.pipe(v.string(), v.description("The item's pattern (for example, polka dots).")),
        ),
        pause: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Publication of this item should be temporarily paused. Acceptable values are: - "`ads`" ',
            ),
          ),
        ),
        pickupMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pick up option for the item. Acceptable values are: - "`buy`" - "`reserve`" - "`ship to store`" - "`not supported`" ',
            ),
          ),
        ),
        pickupSla: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Item store pickup timeline. Acceptable values are: - "`same day`" - "`next day`" - "`2-day`" - "`3-day`" - "`4-day`" - "`5-day`" - "`6-day`" - "`7-day`" - "`multi-week`" ',
            ),
          ),
        ),
        price: v.optional(v.pipe(PriceSchema, v.description('Price of the item.'))),
        productDetails: v.optional(
          v.pipe(
            v.array(ProductProductDetailSchema),
            v.description('Technical specification or additional product details.'),
          ),
        ),
        productHeight: v.optional(
          v.pipe(
            ProductDimensionSchema,
            v.description(
              'The height of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            ),
          ),
        ),
        productHighlights: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Bullet points describing the most relevant highlights of a product.'),
          ),
        ),
        productLength: v.optional(
          v.pipe(
            ProductDimensionSchema,
            v.description(
              'The length of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            ),
          ),
        ),
        productTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Categories of the item (formatted as in product data specification).'),
          ),
        ),
        productWeight: v.optional(
          v.pipe(
            ProductWeightSchema,
            v.description(
              'The weight of the product in the units provided. The value must be between 0 (exclusive) and 2000 (inclusive).',
            ),
          ),
        ),
        productWidth: v.optional(
          v.pipe(
            ProductDimensionSchema,
            v.description(
              'The width of the product in the units provided. The value must be between 0 (exclusive) and 3000 (inclusive).',
            ),
          ),
        ),
        promotionIds: v.optional(
          v.pipe(v.array(v.string()), v.description('The unique ID of a promotion.')),
        ),
        salePrice: v.optional(
          v.pipe(PriceSchema, v.description('Advertised sale price of the item.')),
        ),
        salePriceEffectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date range during which the item is on sale (see product data specification ).',
            ),
          ),
        ),
        sellOnGoogleQuantity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The quantity of the product that is available for selling on Google. Supported only for online products.',
            ),
          ),
        ),
        shipping: v.optional(
          v.pipe(v.array(ProductShippingSchema), v.description('Shipping rules.')),
        ),
        shippingHeight: v.optional(
          v.pipe(ProductShippingDimensionSchema, v.description('Height of the item for shipping.')),
        ),
        shippingLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The shipping label of the product, used to group product in account-level shipping rules.',
            ),
          ),
        ),
        shippingLength: v.optional(
          v.pipe(ProductShippingDimensionSchema, v.description('Length of the item for shipping.')),
        ),
        shippingWeight: v.optional(
          v.pipe(ProductShippingWeightSchema, v.description('Weight of the item for shipping.')),
        ),
        shippingWidth: v.optional(
          v.pipe(ProductShippingDimensionSchema, v.description('Width of the item for shipping.')),
        ),
        shoppingAdsExcludedCountries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of country codes (ISO 3166-1 alpha-2) to exclude the offer from Shopping Ads destination. Countries from this list are removed from countries configured in MC feed settings.',
            ),
          ),
        ),
        sizeSystem: v.optional(
          v.pipe(
            v.string(),
            v.description('System in which the size is specified. Recommended for apparel items.'),
          ),
        ),
        sizeType: v.optional(
          v.pipe(v.string(), v.description('The cut of the item. Recommended for apparel items.')),
        ),
        sizes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Size of the item. Only one value is allowed. For variants with different sizes, insert a separate product for each size with the same `itemGroupId` value (see size definition).',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The source of the offer, that is, how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
            ),
          ),
        ),
        subscriptionCost: v.optional(
          v.pipe(
            ProductSubscriptionCostSchema,
            v.description(
              'Number of periods (months or years) and amount of payment per period for an item with an associated subscription contract.',
            ),
          ),
        ),
        targetCountry: v.optional(
          v.pipe(
            v.string(),
            v.description("Required. The CLDR territory code for the item's country of sale."),
          ),
        ),
        taxCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tax category of the product, used to configure detailed tax nexus in account-level tax settings.',
            ),
          ),
        ),
        taxes: v.optional(v.pipe(v.array(ProductTaxSchema), v.description('Tax information.'))),
        title: v.optional(v.pipe(v.string(), v.description('Title of the item.'))),
        transitTimeLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The transit time label of the product, used to group product in account-level transit time tables.',
            ),
          ),
        ),
        unitPricingBaseMeasure: v.optional(
          v.pipe(
            ProductUnitPricingBaseMeasureSchema,
            v.description('The preference of the denominator of the unit price.'),
          ),
        ),
        unitPricingMeasure: v.optional(
          v.pipe(
            ProductUnitPricingMeasureSchema,
            v.description('The measure and dimension of an item.'),
          ),
        ),
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdLocalinventory: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
        availability: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Availability of the product. For accepted attribute values, see the local product inventory feed specification.',
            ),
          ),
        ),
        customAttributes: v.optional(
          v.pipe(
            v.array(CustomAttributeSchema),
            v.description(
              'A list of custom (merchant-provided) attributes. Can also be used to submit any attribute of the feed specification in its generic form, for example, `{ "name": "size type", "value": "regular" }`.',
            ),
          ),
        ),
        instoreProductLocation: v.optional(
          v.pipe(v.string(), v.description('In-store product location.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#localInventory`"',
            ),
          ),
        ),
        pickupMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Supported pickup method for this offer. Unless the value is "not supported", this field must be submitted together with `pickupSla`. For accepted attribute values, see the local product inventory feed specification.',
            ),
          ),
        ),
        pickupSla: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expected date that an order will be ready for pickup relative to the order date. Must be submitted together with `pickupMethod`. For accepted attribute values, see the local product inventory feed specification.',
            ),
          ),
        ),
        price: v.optional(v.pipe(PriceSchema, v.description('Price of the product.'))),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description('Quantity of the product. Must be nonnegative.'),
          ),
        ),
        salePrice: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
            ),
          ),
        ),
        salePriceEffectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates may be specified as 'null' if undecided.",
            ),
          ),
        ),
        storeCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Store code of this local inventory resource.'),
          ),
        ),
      }),
    )
    .output(LocalInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdProductsProductIdRegionalinventory: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
        availability: v.optional(
          v.pipe(v.string(), v.description('The availability of the product.')),
        ),
        customAttributes: v.optional(
          v.pipe(
            v.array(CustomAttributeSchema),
            v.description(
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#regionalInventory`".',
            ),
          ),
        ),
        price: v.optional(v.pipe(PriceSchema, v.description('The price of the product.'))),
        regionId: v.optional(
          v.pipe(v.string(), v.description('The ID uniquely identifying each region.')),
        ),
        salePrice: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'The sale price of the product. Mandatory if `sale_price_effective_date` is defined.',
            ),
          ),
        ),
        salePriceEffectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A date range represented by a pair of ISO 8601 dates separated by a space, comma, or slash. Both dates might be specified as 'null' if undecided.",
            ),
          ),
        ),
      }),
    )
    .output(RegionalInventorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatuses: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        destinations: v.optional(v.array(v.string())),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ProductstatusesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
        destinations: v.optional(v.array(v.string())),
      }),
    )
    .output(ProductStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdProductstatusesProductIdRepricingreports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        productId: v.string(),
        endDate: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        ruleId: v.optional(v.string()),
        startDate: v.optional(v.string()),
      }),
    )
    .output(ListRepricingProductReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdPromotions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        brand: v.optional(
          v.pipe(v.array(v.string()), v.description('Product filter by brand for the promotion.')),
        ),
        brandExclusion: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by brand exclusion for the promotion.'),
          ),
        ),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The content language used as part of the unique identifier. `en` content language is available for all target countries. `fr` content language is available for `CA` and `FR` target countries. `de` content language is available for `DE` target country. `nl` content language is available for `NL` target country. `it` content language is available for `IT` target country. `pt` content language is available for `BR` target country. `ja` content language is available for `JP` target country. `ko` content language is available for `KR` target country.',
            ),
          ),
        ),
        couponValueType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Required. Coupon value type for the promotion.'),
          ),
        ),
        freeGiftDescription: v.optional(
          v.pipe(v.string(), v.description('Free gift description for the promotion.')),
        ),
        freeGiftItemId: v.optional(
          v.pipe(v.string(), v.description('Free gift item ID for the promotion.')),
        ),
        freeGiftValue: v.optional(
          v.pipe(PriceAmountSchema, v.description('Free gift value for the promotion.')),
        ),
        genericRedemptionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Generic redemption code for the promotion. To be used with the `offerType` field.',
            ),
          ),
        ),
        getThisQuantityDiscounted: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of items discounted in the promotion.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Output only. The REST promotion ID to uniquely identify the promotion. Content API methods that operate on promotions take this as their `promotionId` parameter. The REST ID for a promotion is of the form channel:contentLanguage:targetCountry:promotionId The `channel` field has a value of `"online"`, `"in_store"`, or `"online_in_store"`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        itemGroupId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by item group ID for the promotion.'),
          ),
        ),
        itemGroupIdExclusion: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by item group ID exclusion for the promotion.'),
          ),
        ),
        itemId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by item ID for the promotion.'),
          ),
        ),
        itemIdExclusion: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by item ID exclusion for the promotion.'),
          ),
        ),
        limitQuantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximum purchase quantity for the promotion.'),
          ),
        ),
        limitValue: v.optional(
          v.pipe(PriceAmountSchema, v.description('Maximum purchase value for the promotion.')),
        ),
        longTitle: v.optional(
          v.pipe(v.string(), v.description('Required. Long title for the promotion.')),
        ),
        minimumPurchaseAmount: v.optional(
          v.pipe(PriceAmountSchema, v.description('Minimum purchase amount for the promotion.')),
        ),
        minimumPurchaseQuantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Minimum purchase quantity for the promotion.'),
          ),
        ),
        moneyBudget: v.optional(
          v.pipe(PriceAmountSchema, v.description('Cost cap for the promotion.')),
        ),
        moneyOffAmount: v.optional(
          v.pipe(
            PriceAmountSchema,
            v.description('The money off amount offered in the promotion.'),
          ),
        ),
        offerType: v.optional(
          v.pipe(
            v.picklist(['OFFER_TYPE_UNSPECIFIED', 'NO_CODE', 'GENERIC_CODE']),
            v.description('Required. Type of the promotion.'),
          ),
        ),
        orderLimit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Order limit for the promotion.'),
          ),
        ),
        percentOff: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The percentage discount offered in the promotion.'),
          ),
        ),
        productApplicability: v.optional(
          v.pipe(
            v.picklist(['PRODUCT_APPLICABILITY_UNSPECIFIED', 'ALL_PRODUCTS', 'SPECIFIC_PRODUCTS']),
            v.description(
              'Required. Applicability of the promotion to either all products or only specific products.',
            ),
          ),
        ),
        productType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by product type for the promotion.'),
          ),
        ),
        productTypeExclusion: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Product filter by product type exclusion for the promotion.'),
          ),
        ),
        promotionDestinationIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Destination ID for the promotion.')),
        ),
        promotionDisplayDates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String representation of the promotion display dates. Deprecated. Use `promotion_display_time_period` instead.',
            ),
          ),
        ),
        promotionDisplayTimePeriod: v.optional(
          v.pipe(
            TimePeriodSchema,
            v.description("`TimePeriod` representation of the promotion's display dates."),
          ),
        ),
        promotionEffectiveDates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String representation of the promotion effective dates. Deprecated. Use `promotion_effective_time_period` instead.',
            ),
          ),
        ),
        promotionEffectiveTimePeriod: v.optional(
          v.pipe(
            TimePeriodSchema,
            v.description(
              "Required. `TimePeriod` representation of the promotion's effective dates.",
            ),
          ),
        ),
        promotionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The user provided promotion ID to uniquely identify the promotion.',
            ),
          ),
        ),
        promotionStatus: v.optional(
          v.pipe(
            PromotionPromotionStatusSchema,
            v.description('Output only. The current status of the promotion.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        promotionUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "URL to the page on the merchant's site where the promotion shows. Local Inventory ads promotions throw an error if no promo url is included. URL is used to confirm that the promotion is valid and can be redeemed.",
            ),
          ),
        ),
        redemptionChannel: v.optional(
          v.pipe(
            v.array(v.picklist(['REDEMPTION_CHANNEL_UNSPECIFIED', 'IN_STORE', 'ONLINE'])),
            v.description(
              'Required. Redemption channel for the promotion. At least one channel is required.',
            ),
          ),
        ),
        shippingServiceNames: v.optional(
          v.pipe(v.array(v.string()), v.description('Shipping service names for the promotion.')),
        ),
        storeApplicability: v.optional(
          v.pipe(
            v.picklist(['STORE_APPLICABILITY_UNSPECIFIED', 'ALL_STORES', 'SPECIFIC_STORES']),
            v.description(
              'Whether the promotion applies to all stores, or only specified stores. Local Inventory ads promotions throw an error if no store applicability is included. An INVALID_ARGUMENT error is thrown if store_applicability is set to ALL_STORES and store_code or score_code_exclusion is set to a value.',
            ),
          ),
        ),
        storeCode: v.optional(
          v.pipe(v.array(v.string()), v.description('Store codes to include for the promotion.')),
        ),
        storeCodeExclusion: v.optional(
          v.pipe(v.array(v.string()), v.description('Store codes to exclude for the promotion.')),
        ),
        targetCountry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target country used as part of the unique identifier. Can be `AU`, `CA`, `DE`, `FR`, `GB`, `IN`, `US`, `BR`, `ES`, `NL`, `JP`, `IT` or `KR`.',
            ),
          ),
        ),
      }),
    )
    .output(PromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPromotionsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        id: v.string(),
      }),
    )
    .output(PromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(PubsubNotificationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdPubsubnotificationsettings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        cloudTopicName: v.optional(
          v.pipe(
            v.string(),
            v.description('Cloud pub/sub topic to which notifications are sent (read-only).'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#pubsubNotificationSettings`"',
            ),
          ),
        ),
        registeredEvents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of event types. Acceptable values are: - "`orderPendingShipment`" ',
            ),
          ),
        ),
      }),
    )
    .output(PubsubNotificationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdQuotas: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListMethodQuotasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRecommendationsGenerate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        allowedTag: v.optional(v.array(v.string())),
        languageCode: v.optional(v.string()),
      }),
    )
    .output(GenerateRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRecommendationsReportInteraction: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        interactionType: v.optional(
          v.pipe(
            v.picklist(['INTERACTION_TYPE_UNSPECIFIED', 'INTERACTION_CLICK']),
            v.description(
              'Required. Type of the interaction that is reported, for example INTERACTION_CLICK.',
            ),
          ),
        ),
        responseToken: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Token of the response when recommendation was returned.'),
          ),
        ),
        subtype: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Subtype of the recommendations this interaction happened on. This field must be set only to the value that is returned by {@link `RecommendationsService.GenerateRecommendations`} call.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Type of the recommendations on which this interaction happened. This field must be set only to the value that is returned by {@link `GenerateRecommendationsResponse`} call.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListRegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRegions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionId: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The display name of the region.')),
        ),
        geotargetArea: v.optional(
          v.pipe(
            RegionGeoTargetAreaSchema,
            v.description('A list of geotargets that defines the region area.'),
          ),
        ),
        postalCodeArea: v.optional(
          v.pipe(
            RegionPostalCodeAreaSchema,
            v.description('A list of postal codes that defines the region area.'),
          ),
        ),
        regionalInventoryEligible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        shippingEligible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRegionsRegionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionId: v.string(),
      }),
    )
    .output(RegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRegionsRegionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRegionsRegionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionId: v.string(),
        updateMask: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The display name of the region.')),
        ),
        geotargetArea: v.optional(
          v.pipe(
            RegionGeoTargetAreaSchema,
            v.description('A list of geotargets that defines the region area.'),
          ),
        ),
        postalCodeArea: v.optional(
          v.pipe(
            RegionPostalCodeAreaSchema,
            v.description('A list of postal codes that defines the region area.'),
          ),
        ),
        regionalInventoryEligible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the region is eligible to use in the Regional Inventory configuration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        shippingEligible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the region is eligible to use in the Shipping Services configuration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(RegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReportsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of ReportRows to retrieve in a single page. Defaults to the maximum of 1000. Values above 1000 are coerced to 1000.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Token of the page to retrieve. If not specified, the first page of results is returned. In order to request the next page of results, the value obtained from `next_page_token` in the previous response should be used.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Query that defines performance metrics to retrieve and dimensions according to which the metrics are to be segmented. For details on how to construct your query, see the [Query Language guide](https://developers.google.com/shopping-content/guides/reports/query-language/overview).',
            ),
          ),
        ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrules: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        countryCode: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListRepricingRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdRepricingrules: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        ruleId: v.optional(v.string()),
        cogsBasedRule: v.optional(
          v.pipe(
            RepricingRuleCostOfGoodsSaleRuleSchema,
            v.description(
              'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
            ),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
            ),
          ),
        ),
        effectiveTimePeriod: v.optional(
          v.pipe(
            RepricingRuleEffectiveTimeSchema,
            v.description('Required. Time period when the rule should take effect.'),
          ),
        ),
        eligibleOfferMatcher: v.optional(
          v.pipe(
            RepricingRuleEligibleOfferMatcherSchema,
            v.description('Required. Match criteria for the eligible offers.'),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
            ),
          ),
        ),
        paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
            ),
          ),
        ),
        restriction: v.optional(
          v.pipe(
            RepricingRuleRestrictionSchema,
            v.description('Required. Restriction of the rule appliance.'),
          ),
        ),
        statsBasedRule: v.optional(
          v.pipe(
            RepricingRuleStatsBasedRuleSchema,
            v.description(
              'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
            ),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title for the rule.'))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'REPRICING_RULE_TYPE_UNSPECIFIED',
              'TYPE_STATS_BASED',
              'TYPE_COGS_BASED',
              'TYPE_SALES_VOLUME_BASED',
              'TYPE_COMPETITIVE_PRICE',
            ]),
            v.description('Required. Immutable. The type of the rule.'),
          ),
        ),
      }),
    )
    .output(RepricingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        ruleId: v.string(),
      }),
    )
    .output(RepricingRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        ruleId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdRepricingrulesRuleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        ruleId: v.string(),
        cogsBasedRule: v.optional(
          v.pipe(
            RepricingRuleCostOfGoodsSaleRuleSchema,
            v.description(
              'The rule definition for TYPE_COGS_BASED. Required when the rule type is TYPE_COGS_BASED.',
            ),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. [CLDR country code](http://www.unicode.org/repos/cldr/tags/latest/common/main/en.xml) (e.g. "US").',
            ),
          ),
        ),
        effectiveTimePeriod: v.optional(
          v.pipe(
            RepricingRuleEffectiveTimeSchema,
            v.description('Required. Time period when the rule should take effect.'),
          ),
        ),
        eligibleOfferMatcher: v.optional(
          v.pipe(
            RepricingRuleEligibleOfferMatcherSchema,
            v.description('Required. Match criteria for the eligible offers.'),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The two-letter ISO 639-1 language code associated with the repricing rule.',
            ),
          ),
        ),
        paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Represents whether a rule is paused. A paused rule will behave like a non-paused rule within CRUD operations, with the major difference that a paused rule will not be evaluated and will have no effect on offers.',
            ),
          ),
        ),
        restriction: v.optional(
          v.pipe(
            RepricingRuleRestrictionSchema,
            v.description('Required. Restriction of the rule appliance.'),
          ),
        ),
        statsBasedRule: v.optional(
          v.pipe(
            RepricingRuleStatsBasedRuleSchema,
            v.description(
              'The rule definition for TYPE_STATS_BASED. Required when the rule type is TYPE_STATS_BASED.',
            ),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title for the rule.'))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'REPRICING_RULE_TYPE_UNSPECIFIED',
              'TYPE_STATS_BASED',
              'TYPE_COGS_BASED',
              'TYPE_SALES_VOLUME_BASED',
              'TYPE_COMPETITIVE_PRICE',
            ]),
            v.description('Required. Immutable. The type of the rule.'),
          ),
        ),
      }),
    )
    .output(RepricingRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdRepricingrulesRuleIdRepricingreports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        ruleId: v.string(),
        endDate: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
      }),
    )
    .output(ListRepricingRuleReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddress: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        country: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ReturnaddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnaddress: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        address: v.optional(
          v.pipe(ReturnAddressAddressSchema, v.description('Required. The address.')),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The country of sale where the return address is applicable.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#returnAddress`"',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The user-defined label of the return address. For the default address, use the label "default".',
            ),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description("Required. The merchant's contact phone number regarding the return."),
          ),
        ),
        returnAddressId: v.optional(
          v.pipe(v.string(), v.description('Return address ID generated by Google.')),
        ),
      }),
    )
    .output(ReturnAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnAddressId: v.string(),
      }),
    )
    .output(ReturnAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnaddressReturnAddressId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnAddressId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(ReturnpolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The country of sale where the return policy is applicable.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#returnPolicy`"',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The user-defined label of the return policy. For the default policy, use the label "default".',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The name of the policy as shown in Merchant Center.'),
          ),
        ),
        nonFreeReturnReasons: v.optional(
          v.pipe(v.array(v.string()), v.description('Return reasons that will incur return fees.')),
        ),
        policy: v.optional(
          v.pipe(ReturnPolicyPolicySchema, v.description('Required. The policy.')),
        ),
        returnPolicyId: v.optional(
          v.pipe(v.string(), v.description('Return policy ID generated by Google.')),
        ),
        returnShippingFee: v.optional(
          v.pipe(
            PriceSchema,
            v.description('The return shipping fee that will apply to non free return reasons.'),
          ),
        ),
        seasonalOverrides: v.optional(
          v.pipe(
            v.array(ReturnPolicySeasonalOverrideSchema),
            v.description('An optional list of seasonal overrides.'),
          ),
        ),
      }),
    )
    .output(ReturnPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnPolicyId: v.string(),
      }),
    )
    .output(ReturnPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyReturnPolicyId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnPolicyId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonline: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(ListReturnPolicyOnlineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdReturnpolicyonline: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        countries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
            ),
          ),
        ),
        itemConditions: v.optional(
          v.pipe(
            v.array(v.picklist(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'])),
            v.description(
              'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the policy as shown in Merchant Center.')),
        ),
        policy: v.optional(
          v.pipe(ReturnPolicyOnlinePolicySchema, v.description('The return policy.')),
        ),
        restockingFee: v.optional(
          v.pipe(
            ReturnPolicyOnlineRestockingFeeSchema,
            v.description(
              'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
            ),
          ),
        ),
        returnMethods: v.optional(
          v.pipe(
            v.array(v.picklist(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK'])),
            v.description(
              'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
            ),
          ),
        ),
        returnPolicyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Return policy ID generated by Google.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        returnPolicyUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The return policy uri. This can used by Google to do a sanity check for the policy.',
            ),
          ),
        ),
        returnReasonCategoryInfo: v.optional(
          v.pipe(
            v.array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema),
            v.description(
              'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
            ),
          ),
        ),
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnPolicyId: v.string(),
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnPolicyId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantIdReturnpolicyonlineReturnPolicyId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        returnPolicyId: v.string(),
        countries: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The countries of sale where the return policy is applicable. The values must be a valid 2 letter ISO 3166 code, e.g. "US".',
            ),
          ),
        ),
        itemConditions: v.optional(
          v.pipe(
            v.array(v.picklist(['ITEM_CONDITION_UNSPECIFIED', 'NEW', 'USED'])),
            v.description(
              'The item conditions that are accepted for returns. This is required to not be empty unless the type of return policy is noReturns.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique user-defined label of the return policy. The same label cannot be used in different return policies for the same country. Policies with the label 'default' will apply to all products, unless a product specifies a return_policy_label attribute.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the policy as shown in Merchant Center.')),
        ),
        policy: v.optional(
          v.pipe(ReturnPolicyOnlinePolicySchema, v.description('The return policy.')),
        ),
        restockingFee: v.optional(
          v.pipe(
            ReturnPolicyOnlineRestockingFeeSchema,
            v.description(
              'The restocking fee that applies to all return reason categories. This would be treated as a free restocking fee if the value is not set.',
            ),
          ),
        ),
        returnMethods: v.optional(
          v.pipe(
            v.array(v.picklist(['RETURN_METHOD_UNSPECIFIED', 'BY_MAIL', 'IN_STORE', 'AT_A_KIOSK'])),
            v.description(
              'The return methods of how customers can return an item. This value is required to not be empty unless the type of return policy is noReturns.',
            ),
          ),
        ),
        returnPolicyUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The return policy uri. This can used by Google to do a sanity check for the policy.',
            ),
          ),
        ),
        returnReasonCategoryInfo: v.optional(
          v.pipe(
            v.array(ReturnPolicyOnlineReturnReasonCategoryInfoSchema),
            v.description(
              'The return reason category information. This required to not be empty unless the type of return policy is noReturns.',
            ),
          ),
        ),
      }),
    )
    .output(ReturnPolicyOnlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        transferEndDate: v.optional(v.string()),
        transferStartDate: v.optional(v.string()),
      }),
    )
    .output(SettlementreportsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        settlementId: v.string(),
      }),
    )
    .output(SettlementReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSettlementreportsSettlementIdTransactions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        settlementId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        transactionIds: v.optional(v.array(v.string())),
      }),
    )
    .output(SettlementtransactionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ShippingsettingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
      }),
    )
    .output(ShippingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMerchantIdShippingsettingsAccountId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        accountId: v.string(),
        postalCodeGroups: v.optional(
          v.pipe(
            v.array(PostalCodeGroupSchema),
            v.description(
              'A list of postal code groups that can be referred to in `services`. Optional.',
            ),
          ),
        ),
        services: v.optional(
          v.pipe(
            v.array(ServiceSchema),
            v.description("The target account's list of services. Optional."),
          ),
        ),
        warehouses: v.optional(
          v.pipe(
            v.array(WarehouseSchema),
            v.description('Optional. A list of warehouses which can be referred to in `services`.'),
          ),
        ),
      }),
    )
    .output(ShippingSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdShoppingadsprogram: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(ShoppingAdsProgramStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdShoppingadsprogramRequestreview: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        regionCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The code [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the country for which review is to be requested.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedCarriers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(ShippingsettingsGetSupportedCarriersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedHolidays: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(ShippingsettingsGetSupportedHolidaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdSupportedPickupServices: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
      }),
    )
    .output(ShippingsettingsGetSupportedPickupServicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestorders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created through `template_name`, or the addresses of orders created through `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to "`US`".',
            ),
          ),
        ),
        templateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The test order template to use. Specify as an alternative to `testOrder` as a shortcut for retrieving a template and then creating an order using that template. Acceptable values are: - "`template1`" - "`template1a`" - "`template1b`" - "`template2`" - "`template3`" ',
            ),
          ),
        ),
        testOrder: v.optional(v.pipe(TestOrderSchema, v.description('The test order to create.'))),
      }),
    )
    .output(OrdersCreateTestOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdAdvance: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
      }),
    )
    .output(OrdersAdvanceTestOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdTestordersOrderIdCancelByCustomer: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        orderId: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the cancellation. Acceptable values are: - "`changedMind`" - "`orderedWrongItem`" - "`other`" ',
            ),
          ),
        ),
      }),
    )
    .output(OrdersCancelTestOrderByCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantIdTestordertemplatesTemplateName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        merchantId: v.string(),
        templateName: v.picklist([
          'TEMPLATE1',
          'TEMPLATE2',
          'TEMPLATE1A',
          'TEMPLATE1B',
          'TEMPLATE3',
          'TEMPLATE4',
        ]),
        country: v.optional(v.string()),
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
