import { initTRPC, TRPCError } from '@trpc/server'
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
        dryRun: z.boolean().exactOptional(),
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
        businessInformation: AccountBusinessInformationSchema.meta({
          description: 'The business information of the account.',
        }).exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.meta({
          description:
            'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
        }).exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        businessInformation: AccountBusinessInformationSchema.meta({
          description: 'The business information of the account.',
        }).exactOptional(),
        googleMyBusinessLink: AccountGoogleMyBusinessLinkSchema.meta({
          description:
            'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
        }).exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
    .output(AccountsLinkResponseSchema)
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
        dryRun: z.boolean().exactOptional(),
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
    .output(AccountTaxSchema)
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
        dryRun: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        language: z.string().exactOptional(),
      }),
    )
    .output(DatafeedStatusSchema)
    .query(() => {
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
        dryRun: z.boolean().exactOptional(),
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
        createdEndDate: z.string().exactOptional(),
        createdStartDate: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(OrderreturnsListResponseSchema)
    .query(() => {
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
              'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
        amount: PriceSchema.meta({
          description: 'Deprecated. Please use amountPretax and amountTax instead.',
        }).exactOptional(),
        amountPretax: PriceSchema.meta({
          description:
            'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
        }).exactOptional(),
        amountTax: PriceSchema.meta({
          description:
            'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
        }).exactOptional(),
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
    .output(OrdersCancelLineItemResponseSchema)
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
        amountPretax: PriceSchema.meta({
          description: 'The amount that is refunded. Required.',
        }).exactOptional(),
        amountTax: PriceSchema.meta({
          description: 'Tax amount that correspond to refund amount in amountPretax. Required.',
        }).exactOptional(),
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
    .output(OrdersInStoreRefundLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefund: t.procedure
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
        amount: PriceSchema.meta({
          description: 'Deprecated. Please use amountPretax and amountTax instead.',
        }).exactOptional(),
        amountPretax: PriceSchema.meta({
          description:
            'The amount that is refunded. Either amount or amountPretax should be filled.',
        }).exactOptional(),
        amountTax: PriceSchema.meta({
          description:
            'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
        }).exactOptional(),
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
    .output(OrdersRefundResponseSchema)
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
  postMerchantIdOrdersOrderIdReturnLineItem: t.procedure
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
    .output(OrdersReturnLineItemResponseSchema)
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
        amountPretax: PriceSchema.meta({
          description:
            'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
        }).exactOptional(),
        amountTax: PriceSchema.meta({
          description:
            'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
        }).exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        includeInvalidInsertedItems: z.boolean().exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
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
        costOfGoodsSold: PriceSchema.meta({
          description: 'Cost of goods sold. Used for gross profit reporting.',
        }).exactOptional(),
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
        link: z
          .string()
          .meta({ description: "URL directly linking to your item's page on your website." })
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
        price: PriceSchema.meta({ description: 'Price of the item.' }).exactOptional(),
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
        salePrice: PriceSchema.meta({
          description: 'Advertised sale price of the item.',
        }).exactOptional(),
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
        unitPricingBaseMeasure: ProductUnitPricingBaseMeasureSchema.meta({
          description: 'The preference of the denominator of the unit price.',
        }).exactOptional(),
        unitPricingMeasure: ProductUnitPricingMeasureSchema.meta({
          description: 'The measure and dimension of an item.',
        }).exactOptional(),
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
        dryRun: z.boolean().exactOptional(),
      }),
    )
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
        includeAttributes: z.boolean().exactOptional(),
        includeInvalidInsertedItems: z.boolean().exactOptional(),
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
        includeAttributes: z.boolean().exactOptional(),
      }),
    )
    .output(ProductStatusSchema)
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
        dryRun: z.boolean().exactOptional(),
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
        templateName: z.enum(['TEMPLATE1', 'TEMPLATE2', 'TEMPLATE1A', 'TEMPLATE1B', 'TEMPLATE3']),
        country: z.string().exactOptional(),
      }),
    )
    .output(OrdersGetTestOrderTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
