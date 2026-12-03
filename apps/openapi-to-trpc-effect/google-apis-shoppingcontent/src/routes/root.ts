import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
          dryRun: Schema.optionalKey(Schema.Boolean),
          adultContent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the merchant sells adult content.',
            }),
          ),
          adwordsLinks: Schema.optionalKey(
            Schema.Array(AccountAdwordsLinkSchema).annotate({
              description:
                'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
            }),
          ),
          businessInformation: Schema.optionalKey(
            AccountBusinessInformationSchema.annotate({
              description: 'The business information of the account.',
            }),
          ),
          googleMyBusinessLink: Schema.optionalKey(
            AccountGoogleMyBusinessLinkSchema.annotate({
              description:
                'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for update. Merchant Center account ID.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Display name for the account.' }),
          ),
          reviewsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[DEPRECATED] This field is never returned and will be ignored if provided.',
            }),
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
                'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
          dryRun: Schema.optionalKey(Schema.Boolean),
          adultContent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the merchant sells adult content.',
            }),
          ),
          adwordsLinks: Schema.optionalKey(
            Schema.Array(AccountAdwordsLinkSchema).annotate({
              description:
                'List of linked AdWords accounts that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected either in the AdWords interface or through the AdWords API. To delete an active link, or to cancel a link request, remove it from the list.',
            }),
          ),
          businessInformation: Schema.optionalKey(
            AccountBusinessInformationSchema.annotate({
              description: 'The business information of the account.',
            }),
          ),
          googleMyBusinessLink: Schema.optionalKey(
            AccountGoogleMyBusinessLinkSchema.annotate({
              description:
                'The GMB account which is linked or in the process of being linked with the Merchant Center account.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required for update. Merchant Center account ID.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "`content#account`"',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Display name for the account.' }),
          ),
          reviewsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[DEPRECATED] This field is never returned and will be ignored if provided.',
            }),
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
                'List of linked YouTube channels that are active or pending approval. To create a new link request, add a new link with status `active` to the list. It will remain in a `pending` state until approved or rejected in the YT Creator Studio interface. To delete an active link, or to cancel a link request, remove it from the list.',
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
          linkType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of the link between the two accounts. Acceptable values are: - "`channelPartner`" - "`eCommercePlatform`" ',
            }),
          ),
          linkedAccountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the linked account.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsLinkResponseSchema))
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
          dryRun: Schema.optionalKey(Schema.Boolean),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "content#accountTax".',
            }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(AccountTaxTaxRuleSchema).annotate({
              description:
                'Tax rules. Updating the tax rules will enable US taxes (not reversible). Defining no rules is equivalent to not charging tax at all.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTaxSchema))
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
          dryRun: Schema.optionalKey(Schema.Boolean),
          attributeLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
          intendedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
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
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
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
          dryRun: Schema.optionalKey(Schema.Boolean),
          attributeLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The two-letter ISO 639-1 language in which the attributes are defined in the data feed.',
            }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[DEPRECATED] Please use targets[].language instead. The two-letter ISO 639-1 language of the items in the feed. Must be a valid language for `targetCountry`.',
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
          intendedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '[DEPRECATED] Please use targets[].includedDestinations instead. The list of intended destinations (corresponds to checked check boxes in Merchant Center).',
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
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[DEPRECATED] Please use targets[].country instead. The country where the items in the feed will be included in the search index, represented as a CLDR territory code.',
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatafeedStatusSchema))
    .query(() => {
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
          createdEndDate: Schema.optionalKey(Schema.String),
          createdStartDate: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orderBy: Schema.optionalKey(
            Schema.Literals(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderreturnsListResponseSchema))
    .query(() => {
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
                'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
          amount: Schema.optionalKey(
            PriceSchema.annotate({
              description: 'Deprecated. Please use amountPretax and amountTax instead.',
            }),
          ),
          amountPretax: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Amount to refund for the cancelation. Optional. If not set, Google will calculate the default based on the price and tax of the items involved. The amount must not be larger than the net amount left on the order.',
            }),
          ),
          amountTax: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Tax amount that corresponds to cancellation amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
            }),
          ),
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
                'The reason for the cancellation. Acceptable values are: - "`customerInitiatedCancel`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`noInventory`" - "`other`" - "`priceError`" - "`shippingPriceError`" - "`taxError`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" ',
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
          amountPretax: Schema.optionalKey(
            PriceSchema.annotate({ description: 'The amount that is refunded. Required.' }),
          ),
          amountTax: Schema.optionalKey(
            PriceSchema.annotate({
              description: 'Tax amount that correspond to refund amount in amountPretax. Required.',
            }),
          ),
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
                'The reason for the return. Acceptable values are: - "`customerDiscretionaryReturn`" - "`customerInitiatedMerchantCancel`" - "`deliveredTooLate`" - "`expiredItem`" - "`invalidCoupon`" - "`malformedShippingAddress`" - "`other`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`qualityNotAsExpected`" - "`undeliverableShippingAddress`" - "`unsupportedPoBoxAddress`" - "`wrongProductShipped`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersInStoreRefundLineItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantIdOrdersOrderIdRefund: t.procedure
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
            PriceSchema.annotate({
              description: 'Deprecated. Please use amountPretax and amountTax instead.',
            }),
          ),
          amountPretax: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The amount that is refunded. Either amount or amountPretax should be filled.',
            }),
          ),
          amountTax: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, amountPretax must be set. Calculated automatically if not provided.',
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
                'The reason for the refund. Acceptable values are: - "`adjustment`" - "`courtesyAdjustment`" - "`customerCanceled`" - "`customerDiscretionaryReturn`" - "`deliveredLateByCarrier`" - "`feeAdjustment`" - "`lateShipmentCredit`" - "`noInventory`" - "`other`" - "`priceError`" - "`productArrivedDamaged`" - "`productNotAsDescribed`" - "`shippingCostAdjustment`" - "`taxAdjustment`" - "`undeliverableShippingAddress`" - "`wrongProductShipped`" ',
            }),
          ),
          reasonText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The explanation of the reason.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersRefundResponseSchema))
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
  postMerchantIdOrdersOrderIdReturnLineItem: t.procedure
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
              description: 'The quantity to return.',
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersReturnLineItemResponseSchema))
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
          amountPretax: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The amount that is refunded. If omitted, refundless return is assumed (same as calling returnLineItem method).',
            }),
          ),
          amountTax: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'Tax amount that corresponds to refund amount in amountPretax. Optional, but if filled, then amountPretax must be set. Calculated automatically if not provided.',
            }),
          ),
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
          carrier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. Please use shipmentInfo instead. The carrier handling the shipment. See `shipments[].carrier` in the Orders resource representation for a list of acceptable values.',
            }),
          ),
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
          shipmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Deprecated. Please use shipmentInfo instead. The ID of the shipment.',
            }),
          ),
          shipmentInfos: Schema.optionalKey(
            Schema.Array(OrdersCustomBatchRequestEntryShipLineItemsShipmentInfoSchema).annotate({
              description:
                'Shipment information. This field is repeated because a single line item can be shipped in several packages (and have several tracking IDs).',
            }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Deprecated. Please use shipmentInfo instead. The tracking ID for the shipment.',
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
                'Updated delivery by date, in ISO 8601 format. If not specified only ship by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
                'Updated ship by date, in ISO 8601 format. If not specified only deliver by date is updated. Provided date should be within 1 year timeframe and can not be a date in the past.',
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
          operationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the operation. Unique across all operations for a given order.',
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
                "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
                "Required. The identifier of the merchant's store. Either a `storeCode` inserted via the API or the code of the store in Google My Business.",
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
          includeInvalidInsertedItems: Schema.optionalKey(Schema.Boolean),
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
          dryRun: Schema.optionalKey(Schema.Boolean),
          additionalImageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional URLs of images of the item.',
            }),
          ),
          additionalProductTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Additional categories of the item (formatted as in products data specification).',
            }),
          ),
          adult: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Should be set to true if the item is targeted towards adults.',
            }),
          ),
          adwordsGrouping: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Used to group items in an arbitrary way. Only for CPA%, discouraged otherwise.',
            }),
          ),
          adwordsLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Similar to adwords_grouping, but only works on CPC.',
            }),
          ),
          adwordsRedirect: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Allows advertisers to override the item URL when the product is shown within the context of Product Ads.',
            }),
          ),
          ageGroup: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Target age group of the item. Acceptable values are: - "`adult`" - "`infant`" - "`kids`" - "`newborn`" - "`toddler`" - "`youngAdult`" ',
            }),
          ),
          aspects: Schema.optionalKey(
            Schema.Array(ProductAspectSchema).annotate({ description: 'Deprecated. Do not use.' }),
          ),
          availability: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Availability status of the item. Acceptable values are: - "`in stock`" - "`out of stock`" - "`preorder`" ',
            }),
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
            Schema.String.annotate({
              description:
                'Condition or state of the item. Acceptable values are: - "`new`" - "`refurbished`" - "`used`" ',
            }),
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
                'A list of custom (merchant-provided) attributes. It can also be used for submitting any attribute of the feed specification in its generic form (e.g., `{ "name": "size type", "value": "regular" }`). This is useful for submitting attributes not explicitly exposed by the API, such as additional attributes used for Buy on Google (formerly known as Shopping Actions).',
            }),
          ),
          customGroups: Schema.optionalKey(
            Schema.Array(CustomGroupSchema).annotate({
              description: 'A list of custom (merchant-provided) custom attribute groups.',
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
          destinations: Schema.optionalKey(
            Schema.Array(ProductDestinationSchema).annotate({
              description: 'Specifies the intended destinations for the product.',
            }),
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
              description:
                'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
            }),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date on which the item should expire, as specified upon insertion, in ISO 8601 format. The actual expiration date in Google Shopping is exposed in `productstatuses` as `googleExpirationDate` and might be earlier if `expirationDate` is too far in the future.',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Target gender of the item. Acceptable values are: - "`female`" - "`male`" - "`unisex`" ',
            }),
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
                'The REST ID of the product. Content API methods that operate on products take this as their `productId` parameter. The REST ID for a product is of the form channel:contentLanguage: targetCountry: offerId.',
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
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "URL directly linking to your item's page on your website.",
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
              description:
                'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
            }),
          ),
          maxHandlingTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Maximal product handling time (in business days).',
            }),
          ),
          minEnergyEfficiencyClass: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The energy efficiency class as defined in EU directive 2010/30/EU. Acceptable values are: - "`A`" - "`A+`" - "`A++`" - "`A+++`" - "`B`" - "`C`" - "`D`" - "`E`" - "`F`" - "`G`" ',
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
          onlineOnly: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Deprecated.' })),
          pattern: Schema.optionalKey(
            Schema.String.annotate({ description: "The item's pattern (e.g. polka dots)." }),
          ),
          price: Schema.optionalKey(PriceSchema.annotate({ description: 'Price of the item.' })),
          productType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your category of the item (formatted as in products data specification).',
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
                'Date range during which the item is on sale (see products data specification ).',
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
          sizeSystem: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'System in which the size is specified. Recommended for apparel items. Acceptable values are: - "`AU`" - "`BR`" - "`CN`" - "`DE`" - "`EU`" - "`FR`" - "`IT`" - "`JP`" - "`MEX`" - "`UK`" - "`US`" ',
            }),
          ),
          sizeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cut of the item. Recommended for apparel items. Acceptable values are: - "`big and tall`" - "`maternity`" - "`oversize`" - "`petite`" - "`plus`" - "`regular`" ',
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
                'The source of the offer, i.e., how the offer was created. Acceptable values are: - "`api`" - "`crawl`" - "`feed`" ',
            }),
          ),
          targetCountry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The CLDR territory code for the item.',
            }),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(ProductTaxSchema).annotate({ description: 'Tax information.' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the item.' })),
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
          validatedDestinations: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Deprecated. The read-only list of intended destinations which passed validation.',
            }),
          ),
          warnings: Schema.optionalKey(
            Schema.Array(ErrorSchema).annotate({ description: 'Read-only warnings.' }),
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
          dryRun: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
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
          includeAttributes: Schema.optionalKey(Schema.Boolean),
          includeInvalidInsertedItems: Schema.optionalKey(Schema.Boolean),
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
          includeAttributes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductStatusSchema))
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
          dryRun: Schema.optionalKey(Schema.Boolean),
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
                'The CLDR territory code of the country of the test order to create. Affects the currency and addresses of orders created via `template_name`, or the addresses of orders created via `test_order`. Acceptable values are: - "`US`" - "`FR`" Defaults to `US`.',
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
