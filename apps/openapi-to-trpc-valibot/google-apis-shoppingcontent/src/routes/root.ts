import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  AccountsClaimWebsiteResponseSchema,
  AccountsLinkResponseSchema,
  AccountsListResponseSchema,
  AccountstatusesListResponseSchema,
  AccounttaxListResponseSchema,
  CustomAttributeSchema,
  CustomGroupSchema,
  DatafeedFetchScheduleSchema,
  DatafeedFormatSchema,
  DatafeedSchema,
  DatafeedStatusSchema,
  DatafeedTargetSchema,
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
  DatafeedstatusesListResponseSchema,
  ErrorSchema,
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
  OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema,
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
  ProductsListResponseSchema,
  ProductstatusesListResponseSchema,
  ServiceSchema,
  ShipmentInvoiceLineItemInvoiceSchema,
  ShipmentInvoiceSchema,
  ShippingSettingsSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
  TestOrderSchema,
  WarehouseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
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
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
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
        dryRun: v.optional(v.boolean()),
        adultContent: v.optional(
          v.pipe(v.boolean(), v.description('Indicates whether the merchant sells adult content.')),
        ),
        adwordsLinks: v.optional(
          v.pipe(
            v.array(AccountAdwordsLinkSchema),
            v.description(
              'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
            ),
          ),
        ),
        businessInformation: v.optional(
          v.pipe(
            AccountBusinessInformationSchema,
            v.description('The business information of the account.'),
          ),
        ),
        googleMyBusinessLink: v.optional(
          v.pipe(
            AccountGoogleMyBusinessLinkSchema,
            v.description(
              'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Required for update. Merchant Center account ID.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Display name for the account.')),
        ),
        reviewsUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[DEPRECATED] This field is never returned and will be ignored if provided.',
            ),
          ),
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
              'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        dryRun: v.optional(v.boolean()),
        adultContent: v.optional(
          v.pipe(v.boolean(), v.description('Indicates whether the merchant sells adult content.')),
        ),
        adwordsLinks: v.optional(
          v.pipe(
            v.array(AccountAdwordsLinkSchema),
            v.description(
              'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
            ),
          ),
        ),
        businessInformation: v.optional(
          v.pipe(
            AccountBusinessInformationSchema,
            v.description('The business information of the account.'),
          ),
        ),
        googleMyBusinessLink: v.optional(
          v.pipe(
            AccountGoogleMyBusinessLinkSchema,
            v.description(
              'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Required for update. Merchant Center account ID.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Display name for the account.')),
        ),
        reviewsUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[DEPRECATED] This field is never returned and will be ignored if provided.',
            ),
          ),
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
              'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
        dryRun: v.optional(v.boolean()),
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
        linkType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
            ),
          ),
        ),
        linkedAccountId: v.optional(
          v.pipe(v.string(), v.description('The ID of the linked account.')),
        ),
      }),
    )
    .output(AccountsLinkResponseSchema)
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
        dryRun: v.optional(v.boolean()),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
            ),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(AccountTaxTaxRuleSchema),
            v.description(
              'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
            ),
          ),
        ),
      }),
    )
    .output(AccountTaxSchema)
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
        dryRun: v.optional(v.boolean()),
        attributeLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            ),
          ),
        ),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
        intendedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
            ),
          ),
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
        targetCountry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
            ),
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
        dryRun: v.optional(v.boolean()),
        attributeLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            ),
          ),
        ),
        contentLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
        intendedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
            ),
          ),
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
        targetCountry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
            ),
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
        dryRun: v.optional(v.boolean()),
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
        dryRun: v.optional(v.boolean()),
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
        language: v.optional(v.string()),
      }),
    )
    .output(DatafeedStatusSchema)
    .query(() => {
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
        dryRun: v.optional(v.boolean()),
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
        createdEndDate: v.optional(v.string()),
        createdStartDate: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        orderBy: v.optional(v.picklist(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC'])),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(OrderreturnsListResponseSchema)
    .query(() => {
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
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        amount: v.optional(
          v.pipe(
            PriceSchema,
            v.description('Deprecated. Please use amountPretax and amountTax instead.'),
          ),
        ),
        amountPretax: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
            ),
          ),
        ),
        amountTax: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
            ),
          ),
        ),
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
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        amountPretax: v.optional(
          v.pipe(PriceSchema, v.description('The amount that is refunded. Required.')),
        ),
        amountTax: v.optional(
          v.pipe(
            PriceSchema,
            v.description('Tax amount that correspond to refund amount in amountPretax. Required.'),
          ),
        ),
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
              'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
      }),
    )
    .output(OrdersInStoreRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefund: t.procedure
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
            PriceSchema,
            v.description('Deprecated. Please use amountPretax and amountTax instead.'),
          ),
        ),
        amountPretax: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'The amount that is refunded. Either amount or amountPretax should be filled.',
            ),
          ),
        ),
        amountTax: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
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
              'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
            ),
          ),
        ),
        reasonText: v.optional(v.pipe(v.string(), v.description('The explanation of the reason.'))),
      }),
    )
    .output(OrdersRefundResponseSchema)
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
  postMerchantIdOrdersOrderIdReturnLineItem: t.procedure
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
            v.description('The quantity to return.'),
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
      }),
    )
    .output(OrdersReturnLineItemResponseSchema)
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
        amountPretax: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
            ),
          ),
        ),
        amountTax: v.optional(
          v.pipe(
            PriceSchema,
            v.description(
              'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
            ),
          ),
        ),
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
        carrier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
            ),
          ),
        ),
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
        shipmentId: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. Please use shipmentInfo instead. The ID of the shipment.'),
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
        trackingId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
              'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
              'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the operation. Unique across all operations for a given order.',
            ),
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
        dryRun: v.optional(v.boolean()),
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
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        dryRun: v.optional(v.boolean()),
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
              "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
        dryRun: v.optional(v.boolean()),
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
        dryRun: v.optional(v.boolean()),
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
        includeInvalidInsertedItems: v.optional(v.boolean()),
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
        dryRun: v.optional(v.boolean()),
        additionalImageLinks: v.optional(
          v.pipe(v.array(v.string()), v.description('Additional URLs of images of the item.')),
        ),
        additionalProductTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Additional categories of the item (formatted as in products data specification).',
            ),
          ),
        ),
        adult: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Should be set to true if the item is targeted towards adults.'),
          ),
        ),
        adwordsGrouping: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
            ),
          ),
        ),
        adwordsLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Similar to adwords_grouping, but only works on CPC.'),
          ),
        ),
        adwordsRedirect: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
            ),
          ),
        ),
        ageGroup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
            ),
          ),
        ),
        aspects: v.optional(
          v.pipe(v.array(ProductAspectSchema), v.description('Deprecated. Do not use.')),
        ),
        availability: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
            ),
          ),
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
        condition: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
            ),
          ),
        ),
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
              'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
            ),
          ),
        ),
        customGroups: v.optional(
          v.pipe(
            v.array(CustomGroupSchema),
            v.description('A list of custom (merchant-provided) custom attribute groups.'),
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
        destinations: v.optional(
          v.pipe(
            v.array(ProductDestinationSchema),
            v.description('Specifies the intended destinations for the product.'),
          ),
        ),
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
            v.description(
              'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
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
        gender: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
            ),
          ),
        ),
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
              'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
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
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("URL directly linking to your item's page on your website."),
          ),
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
            v.description(
              'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
            ),
          ),
        ),
        maxHandlingTime: v.optional(
          v.pipe(v.string(), v.description('Maximal product handling time (in business days).')),
        ),
        minEnergyEfficiencyClass: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
            ),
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
        onlineOnly: v.optional(v.pipe(v.boolean(), v.description('Deprecated.'))),
        pattern: v.optional(
          v.pipe(v.string(), v.description("The item's pattern (e.g. polka dots).")),
        ),
        price: v.optional(v.pipe(PriceSchema, v.description('Price of the item.'))),
        productType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your category of the item (formatted as in products data specification).',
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
              'Date range during which the item is on sale (see products data specification ).',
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
        sizeSystem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
            ),
          ),
        ),
        sizeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
            ),
          ),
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
              'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
            ),
          ),
        ),
        targetCountry: v.optional(
          v.pipe(v.string(), v.description('Required. The CLDR territory code for the item.')),
        ),
        taxes: v.optional(v.pipe(v.array(ProductTaxSchema), v.description('Tax information.'))),
        title: v.optional(v.pipe(v.string(), v.description('Title of the item.'))),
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
        validatedDestinations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Deprecated. The read-only list of intended destinations which passed validation.',
            ),
          ),
        ),
        warnings: v.optional(v.pipe(v.array(ErrorSchema), v.description('Read-only warnings.'))),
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
        dryRun: v.optional(v.boolean()),
      }),
    )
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
        includeAttributes: v.optional(v.boolean()),
        includeInvalidInsertedItems: v.optional(v.boolean()),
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
        includeAttributes: v.optional(v.boolean()),
      }),
    )
    .output(ProductStatusSchema)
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
        dryRun: v.optional(v.boolean()),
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
              'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
        ]),
        country: v.optional(v.string()),
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
