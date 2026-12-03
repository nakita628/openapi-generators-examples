import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountInfoSchema,
  AccountPublicationsSchema,
  AccountSynchronizationListSchema,
  AddChannelCatalogRequestSchema,
  AnalyticsIndexSchema,
  AnalyticsStoreIndexSchema,
  ApiCredentialsSchema,
  AutoImportConfigurationSchema,
  AutomaticTransitionInfoListSchema,
  BatchOrderOperationResponseSchema,
  BeezUPColumnConfigurationSchema,
  BeezUPCommonBeezUPColumnNameSchema,
  BeezUPCommonCatalogCategoryFilterSchema,
  BeezUPCommonCatalogCategoryIdSchema,
  BeezUPCommonCatalogCategoryPathSchema,
  BeezUPCommonCatalogColumnIdSchema,
  BeezUPCommonChannelCategoryFilterSchema,
  BeezUPCommonChannelIdSchema,
  BeezUPCommonEmailSchema,
  BeezUPCommonLink3Schema,
  BeezUPCommonPageNumberSchema,
  BeezUPCommonPageSizeSchema,
  BeezUPCommonProductIdSchema,
  BillingPeriodListSchema,
  CatalogColumnListSchema,
  CatalogColumnSchema,
  CatalogIndexSchema,
  CatalogStoreIndexSchema,
  CategoryListSchema,
  ChangeEmailRequestSchema,
  ChangeOrderListRequestItemSchema,
  ChangePasswordRequestSchema,
  ChannelCatalogCategoryConfigurationListSchema,
  ChannelCatalogCategoryConfigurationSchema,
  ChannelCatalogExportCacheInfoResponseSchema,
  ChannelCatalogExportationHistorySchema,
  ChannelCatalogListSchema,
  ChannelCatalogMarketplacePropertiesSchema,
  ChannelCatalogMarketplaceSettingArraySchema,
  ChannelCatalogMarketplaceSettingsSchema,
  ChannelCatalogProductByChannelCatalogRequestSchema,
  ChannelCatalogProductByChannelCatalogResponseSchema,
  ChannelCatalogProductFiltersSchema,
  ChannelCatalogProductInfoListSchema,
  ChannelCatalogProductInfoSchema,
  ChannelCatalogProductsCountersSchema,
  ChannelCatalogSchema,
  ChannelColumnSchema,
  ChannelHeaderSchema,
  ChannelInfoSchema,
  ChannelRootCategorySchema,
  ClearMerchantOrderInfoListRequestSchema,
  CompanyInfoSchema,
  ConfigureAutomaticTransitionRequestSchema,
  ContractsSchema,
  CopyOptimisationResponseSchema,
  CostTypeSchema,
  CreateContractResponseSchema,
  CreateContractSchema,
  CreateStoreRequestSchema,
  CreditCardInfoResponseSchema,
  CreditCardInfoSchema,
  CustomColumnListSchema,
  CustomerIndexSchema,
  DetectedCatalogColumnListSchema,
  DisplayGroupNameSchema,
  DuplicateProductValueConfigurationSchema,
  EmailSchema,
  EncryptedBlocklyExpressionSchema,
  EncryptedExpressionSchema,
  ExclusionFiltersResponseSchema,
  ExportOrderListRequestSchema,
  FeedTypeSchema,
  FilterOperatorSchema,
  FunctionalityRightInfoSchema,
  GenerateBatchOrderInvoiceResponseSchema,
  GetImportationProductsReportRequestErrorCodesSchema,
  GetImportationProductsReportResponseSchema,
  GetImportationReportResponseSchema,
  GetOrderInvoiceDesignPreviewResponseSchema,
  GetOrderInvoiceGeneralSettingsResponseSchema,
  GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
  HttpUrlSchema,
  ImportationCustomColumnListSchema,
  ImportationMonitoringSchema,
  ImportationTechnicalProgressionSchema,
  ImportationsPerStoreResponseSchema,
  ImportationsResponseSchema,
  InputConfigurationSchema,
  InvoiceListSchema,
  InvoiceSequenceNumberSchema,
  LastManualImportInputConfigurationSchema,
  LegacyTrackingChannelCatalogListSchema,
  LegacyTrackingChannelCatalogSchema,
  LinksGetChannelCatalogLinkSchema,
  LinksGetStoreLinkSchema,
  LinksImportationGetImportationMonitoringLinkSchema,
  LoginRequestSchema,
  MarketplaceChannelCatalogListSchema,
  OfferRequestSchema,
  OfferSchema,
  OptimisationActionNameSchema,
  OrderExportationsSchema,
  OrderHistorySchema,
  OrderIndexSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderInvoiceGeneralSettingsSchema,
  OrderListFullSchema,
  OrderListLightSchema,
  OrderListRequestSchema,
  OrderMerchantECommerceSoftwareNameSchema,
  OrderMerchantECommerceSoftwareVersionSchema,
  OrderMerchantOrderIdSchema,
  OrderSchema,
  PersonalInfoSchema,
  PreviewOrderInvoiceResponseSchema,
  ProductListSchema,
  ProductSampleSchema,
  ProductSchema,
  ProductSetVisibilityCriteriaSchema,
  ProductValuesSchema,
  ProfilePictureInfoResponseSchema,
  ProfilePictureInfoSchema,
  PublicChannelIndexSchema,
  PublicChannelInfoListSchema,
  PublicListOfValuesResponseSchema,
  PublicLovIndexSchema,
  PublicationStrategyKindSchema,
  RandomProductListSchema,
  RegisterRequestSchema,
  ReportAdvancedFiltersSchema,
  ReportByCategoryResponseSchema,
  ReportByChannelResponseSchema,
  ReportByDayPerStoreResponseSchema,
  ReportByDayRequestSchema,
  ReportByDayResponseSchema,
  ReportByProductResponseSchema,
  ReportFilterListSchema,
  ReportFilterParametersSchema,
  ReportFilterSchema,
  RuleExecutionReportingsSchema,
  RuleListSchema,
  RuleSchema,
  SetMerchantOrderInfoListRequestSchema,
  StandardOffersSchema,
  StoreAlertsSchema,
  StoreListSchema,
  StoreNameSchema,
  StoreSchema,
  StoreSectorsSchema,
  StoreSharesSchema,
  StoreTrackingStatusSchema,
  StoreUrlSchema,
  SubscriptionIndexSchema,
  SubscriptionMerchantApplicationNameSchema,
  SubscriptionMerchantApplicationVersionSchema,
  SubscriptionNameSchema,
  SubscriptionPushReportingSchema,
  TerminateContractSchema,
  TrackedClicksSchema,
  TrackedExternalOrdersSchema,
  TrackedOrdersSchema,
  TrackingStatusSchema,
  UserColumNameSchema,
  UserFriendInfoSchema,
  UserListOfValuesResponseSchema,
  UserLovIndexSchema,
  ZendeskTokenSchema,
} from '../components'

export const getV2PublicChannels = os
  .route({
    method: 'GET',
    path: '/v2/public/channels/',
    tags: ['Public - Channels - Public Channels'],
    summary: 'Get public channel index',
    description:
      'Use this operation to get the correct link to the channels and to the list of values',
    successDescription: 'Channel list regrouped by country and links to list of values',
  })
  .output(PublicChannelIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PublicChannelsCountryIsoCode = os
  .route({
    method: 'GET',
    path: '/v2/public/channels/{countryIsoCode}',
    tags: ['Public - Channels - Public Channels'],
    summary: 'The channel list for one country',
    successDescription: 'The channel list for one country',
  })
  .input(v.object({ countryIsoCode: v.string() }))
  .output(PublicChannelInfoListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PublicLov = os
  .route({
    method: 'GET',
    path: '/v2/public/lov/',
    tags: ['Public - List of Values - LOV'],
    summary: 'Get all list names',
    successDescription: 'Get the list names',
  })
  .output(PublicLovIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PublicLovListName = os
  .route({
    method: 'GET',
    path: '/v2/public/lov/{listName}',
    tags: ['Public - List of Values - LOV'],
    summary: 'Get the list of values related to this list name',
    successDescription: 'The list of values',
  })
  .input(v.object({ listName: v.string() }))
  .output(PublicListOfValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PublicSecurityLogin = os
  .route({
    method: 'POST',
    path: '/v2/public/security/login',
    tags: ['Public - Security - Security'],
    summary: 'Login',
    description: 'User Login - The login will give your tokens',
    successDescription: 'Your tokens',
  })
  .input(LoginRequestSchema)
  .output(ApiCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PublicSecurityLostpassword = os
  .route({
    method: 'POST',
    path: '/v2/public/security/lostpassword',
    tags: ['Public - Security - Security'],
    summary: 'Lost password',
    description: 'Lost password - Your password will be regenerated and sent to your email',
    successStatus: 204,
    successDescription: 'New password sent',
  })
  .input(BeezUPCommonEmailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PublicSecurityRegister = os
  .route({
    method: 'POST',
    path: '/v2/public/security/register',
    tags: ['Public - Security - Security'],
    summary: 'User Registration',
    description: 'User Registration - Create a new user on BeezUP',
    successStatus: 204,
    successDescription: 'Customer registered',
  })
  .input(RegisterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalytics = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/',
    tags: ['Analytics - Global'],
    summary: 'Get the Analytics API operation index',
    successDescription: 'Analytics API operation index',
  })
  .output(AnalyticsIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsReportsByday = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/reports/byday',
    tags: ['Analytics - Statistics'],
    summary: 'Get the report by day for a StoreId',
    description: 'Get the report by day for a StoreId',
    successDescription: 'Your reporting by day',
  })
  .input(ReportByDayRequestSchema)
  .output(ReportByDayPerStoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsTrackingStatus = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/tracking/status',
    tags: ['Analytics - Tracking'],
    summary: 'Get the global synchronization status of clicks and orders',
    description:
      'Clicks and orders are eventually consistent. \\\nThis operation gets the current global state of projections.\n',
    successDescription: 'The tracking status informations',
  })
  .output(TrackingStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreId = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}',
    tags: ['Analytics - Global'],
    summary: 'Get the Analytics API operation index for one store',
    successDescription: 'Analytics API operation index for one store',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(AnalyticsStoreIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdOptimisationsAllActionName = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/optimisations/all/{actionName}',
    tags: ['Analytics - Optimisations'],
    summary: 'Optimise all products',
    description:
      '/!\\ WARNING /!\\ \\\nApply the operation on every product related to this request. \\\nThis operation is used at the bottom of the analytics page result.\n',
    successStatus: 204,
    successDescription: 'Products optimisatized',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionName = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/optimisations/bycategory/{catalogCategoryId}/{actionName}',
    tags: ['Analytics - Optimisations'],
    summary: 'Optimise products by category',
    description:
      "/!\\ WARNING /!\\ \\\nThis operation will reenable or disable products's category for every channel indicated in the body.\n",
    successStatus: 204,
    successDescription: 'Products optimisatized',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      catalogCategoryId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionName = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/optimisations/bychannel/{channelId}/{actionName}',
    tags: ['Analytics - Optimisations'],
    summary: 'Optimise products by channel',
    description: '/!\\ WARNING /!\\ \\\nApply the operation on every product on this channel.\n',
    successStatus: 204,
    successDescription: 'Products optimisatized',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      channelId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionName = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/optimisations/byproduct/{productId}/{actionName}',
    tags: ['Analytics - Optimisations'],
    summary: 'Optimise product',
    description:
      '/!\\ WARNING /!\\ \\\nThis operation will reenable or disable this product for every channel indicated in the body.\n',
    successStatus: 204,
    successDescription: 'Product(s) optimisatized',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdOptimisationsCopy = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/optimisations/copy',
    tags: ['Analytics - Optimisations'],
    summary: 'Copy product optimisations between 2 channels',
    successDescription: 'Products optimisatisation copied',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      channelIdSource: BeezUPCommonChannelIdSchema,
      channelIdTarget: BeezUPCommonChannelIdSchema,
      keepExistingOptimisation: v.pipe(
        v.boolean(),
        v.description('If true the existing optimisation will be kept'),
        v.metadata({ examples: ['false'] }),
      ),
    }),
  )
  .output(CopyOptimisationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdOptimisationsActionName = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/optimisations/{actionName}',
    tags: ['Analytics - Optimisations'],
    summary: 'Optimise products by page',
    description:
      '/!\\ WARNING /!\\ \\\nApply the operation on every product related to this request. \\\nThis operation is used at the bottom of the analytics page result.\n',
    successStatus: 204,
    successDescription: 'Products optimisatized',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      actionName: v.picklist(['reenable', 'disable']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdReportsBycategory = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/reports/bycategory',
    tags: ['Analytics - Statistics'],
    summary: 'Get the report by category',
    description: 'Get the report by category',
    successDescription: 'Your reporting by channel',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ReportByCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdReportsBychannel = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/reports/bychannel',
    tags: ['Analytics - Statistics'],
    summary: 'Get the report by channel',
    description: 'Get the report by channel',
    successDescription: 'Your reporting by channel',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ReportByChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdReportsByday = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/reports/byday',
    tags: ['Analytics - Statistics'],
    summary: 'Get the report by day for a StoreId',
    description: 'Get the report by day for a StoreId',
    successDescription: 'Your reporting by day',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      advancedFilters: v.optional(ReportAdvancedFiltersSchema),
      beginPeriodUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The begin date of the period for the report'),
        v.metadata({ examples: ['2006-11-20T00:00:00Z'] }),
      ),
      catalogCategoryId: v.optional(BeezUPCommonCatalogCategoryIdSchema),
      channelIds: v.optional(
        v.pipe(
          v.array(BeezUPCommonChannelIdSchema),
          v.description('Indicate the channel identifier list'),
          v.metadata({ examples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']] }),
        ),
      ),
      endPeriodUtcDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The end date of the period for the report'),
        v.metadata({ examples: ['2006-12-20T00:00:00Z'] }),
      ),
      productId: v.optional(BeezUPCommonProductIdSchema),
    }),
  )
  .output(ReportByDayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdReportsByproduct = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/reports/byproduct',
    tags: ['Analytics - Statistics'],
    summary: 'Get the report by product',
    description: 'Get the report by product',
    successDescription: 'Your reporting by product',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ReportByProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdReportsFilters = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/reports/filters',
    tags: ['Analytics - Reports'],
    summary: 'Get report filter list for the given store',
    successDescription: 'Report filter list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ReportFilterListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdReportsFiltersReportFilterId = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}',
    tags: ['Analytics - Reports'],
    summary: 'Get the report filter description',
    successDescription: 'Report filter',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      reportFilterId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ReportFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserAnalyticsStoreIdReportsFiltersReportFilterId = os
  .route({
    method: 'PUT',
    path: '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}',
    tags: ['Analytics - Reports'],
    summary: 'Save the report filter',
    successStatus: 204,
    successDescription: 'Report filter saved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      reportFilterId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      parameters: ReportFilterParametersSchema,
      reportFilterName: v.pipe(
        v.string(),
        v.description('Report filter name'),
        v.metadata({ examples: ['My report filter'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/analytics/{storeId}/reports/filters/{reportFilterId}',
    tags: ['Analytics - Reports'],
    summary: 'Delete the report filter',
    successStatus: 204,
    successDescription: 'Report filter deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      reportFilterId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdRules = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/rules',
    tags: ['Analytics - Rules'],
    summary: 'Gets the list of rules for a given store',
    successDescription: 'Rule list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(RuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRules = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules',
    tags: ['Analytics - Rules'],
    summary: 'Rule creation',
    successStatus: 204,
    successDescription: 'Rule created',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      endUtcDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end validity utc date of the rule'),
          v.metadata({ examples: ['2017-09-30T10:42:40.001Z'] }),
        ),
      ),
      optimisationActionName: OptimisationActionNameSchema,
      reportFilterId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The report filter to use for the rule'),
        v.metadata({ examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'] }),
      ),
      ruleName: v.pipe(
        v.string(),
        v.description('The name of the rule'),
        v.metadata({ examples: ['My rule'] }),
      ),
      startUtcDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start validity utc date of the rule'),
          v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdRulesExecutions = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/rules/executions',
    tags: ['Analytics - Rules'],
    summary: 'Get the rules execution history',
    successDescription: 'Rules executions list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      pageNumber: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(10),
            v.maxValue(100),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
    }),
  )
  .output(RuleExecutionReportingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRulesRun = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules/run',
    tags: ['Analytics - Rules'],
    summary: 'Run all rules for this store',
    successStatus: 204,
    successDescription: 'All rules executed.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdRulesRuleId = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}',
    tags: ['Analytics - Rules'],
    summary: 'Gets the rule',
    successDescription: 'Get Rule',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(RuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserAnalyticsStoreIdRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}',
    tags: ['Analytics - Rules'],
    summary: 'Delete Rule',
    successStatus: 204,
    successDescription: 'Rule deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2UserAnalyticsStoreIdRulesRuleId = os
  .route({
    method: 'PATCH',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}',
    tags: ['Analytics - Rules'],
    summary: 'Update Rule',
    successStatus: 204,
    successDescription: 'Rule updated',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      endUtcDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Not required. The end validity utc date of the rule'),
          v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
        ),
      ),
      ruleName: v.pipe(
        v.string(),
        v.description('The name of the rule'),
        v.metadata({ examples: ['My Rule Renamed'] }),
      ),
      startUtcDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Not required. The start validity utc date of the rule.'),
          v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRulesRuleIdDisable = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}/disable',
    tags: ['Analytics - Rules'],
    summary: 'Disable rule',
    successStatus: 204,
    successDescription: 'Rule disabled',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRulesRuleIdEnable = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}/enable',
    tags: ['Analytics - Rules'],
    summary: 'Enable rule',
    successStatus: 204,
    successDescription: 'Rune enabled',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRulesRuleIdMovedown = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}/movedown',
    tags: ['Analytics - Rules'],
    summary: 'Move the rule down',
    successStatus: 204,
    successDescription: 'Rule moved down',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRulesRuleIdMoveup = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}/moveup',
    tags: ['Analytics - Rules'],
    summary: 'Move the rule up',
    successStatus: 204,
    successDescription: 'Rule moved up',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserAnalyticsStoreIdRulesRuleIdRun = os
  .route({
    method: 'POST',
    path: '/v2/user/analytics/{storeId}/rules/{ruleId}/run',
    tags: ['Analytics - Rules'],
    summary: 'Run rule',
    successStatus: 204,
    successDescription: 'Rule executed',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ruleId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdTrackingClicks = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/tracking/clicks',
    tags: ['Analytics - Tracking'],
    summary: 'Get the latest tracked clicks',
    successDescription: 'Click list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(5),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(TrackedClicksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdTrackingExternalorders = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/tracking/externalorders',
    tags: ['Analytics - Tracking'],
    summary: 'Get the latest tracked external orders',
    successDescription: 'External Order list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(5),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(TrackedExternalOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdTrackingOrders = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/tracking/orders',
    tags: ['Analytics - Tracking'],
    summary: 'Get the latest tracked orders',
    successDescription: 'Order list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(5),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(TrackedOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserAnalyticsStoreIdTrackingStatus = os
  .route({
    method: 'GET',
    path: '/v2/user/analytics/{storeId}/tracking/status',
    tags: ['Analytics - Tracking'],
    summary: 'Get the synchronization status of clicks and orders of a store',
    description:
      'Clicks and orders are eventually consistent. \\\nThis operation gets the current state of projections for a store.\n',
    successDescription: 'Store Tracking Status',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(StoreTrackingStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogs = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/',
    tags: ['Catalogs - Global'],
    summary: 'Get the index of the catalog API',
    description:
      'The operation will give you all the operations you will be able to do and all the LOV used in this API.',
  })
  .output(CatalogIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsBeezupColumns = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/beezupColumns',
    tags: ['Catalogs - Global'],
    summary: 'Get the BeezUP columns',
    description:
      'Get the BeezUP columns, this columns are used for mapping during the manual catalog importation process.',
    successDescription: 'The catalog API index',
  })
  .output(v.array(BeezUPColumnConfigurationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsImportations = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/importations',
    tags: ['Catalogs - Importation Process'],
    summary: 'Get the latest catalog importation reporting for all your stores',
    successDescription: 'The last importation reportings',
  })
  .output(ImportationsPerStoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreId = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}',
    tags: ['Catalogs - Catalog'],
    summary: 'Get the index of the catalog API for this store',
    description:
      'The operation will give you all the operations you will be able to do on this store for this API.',
    successDescription: 'The catalog index',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(CatalogStoreIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdAutoImport = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/autoImport',
    tags: ['Catalogs - Auto'],
    summary: 'Get the auto import configuration',
    successDescription: 'Auto import configuration',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(AutoImportConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserCatalogsStoreIdAutoImport = os
  .route({
    method: 'DELETE',
    path: '/v2/user/catalogs/{storeId}/autoImport',
    tags: ['Catalogs - Auto'],
    summary: 'Delete Auto Import',
    successStatus: 204,
    successDescription: 'Auto import deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdAutoImportActivate = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/autoImport/activate',
    tags: ['Catalogs - Auto'],
    summary: 'Activate the auto importation of the last successful manual catalog importation.',
    description:
      'Once you have made your fist manual catalog importation with success, you can call this operation to import it automatically. No parameter required, we know which one it is.',
    successStatus: 204,
    successDescription: 'Auto import activated',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdAutoImportPause = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/autoImport/pause',
    tags: ['Catalogs - Auto'],
    summary: 'Pause Auto Import',
    successStatus: 204,
    successDescription: 'Auto import paused',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdAutoImportResume = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/autoImport/resume',
    tags: ['Catalogs - Auto'],
    summary: 'Resume Auto Import',
    successStatus: 204,
    successDescription: 'Auto import resumed',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdAutoImportSchedulingInterval = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/autoImport/scheduling/interval',
    tags: ['Catalogs - Auto'],
    summary: 'Configure Auto Import Interval',
    successStatus: 204,
    successDescription: 'Auto import scheduling interval saved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      interval: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
          ),
        ),
        v.description('Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)'),
        v.metadata({ examples: ['04:00:00'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdAutoImportSchedulingSchedules = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/autoImport/scheduling/schedules',
    tags: ['Catalogs - Auto'],
    summary: 'Configure Auto Import Schedules',
    successStatus: 204,
    successDescription: 'Auto import scheduling saved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      localTimeZoneName: v.optional(
        v.pipe(
          v.optional(v.string(), 'Romance Standard Time'),
          v.description('If null the local time zone name will be "Romance Standard Time"'),
          v.metadata({ examples: ['Romance Standard Time'] }),
        ),
      ),
      schedules: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
              ),
            ),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
        ),
        v.metadata({ examples: [['21:00:00', '23:00:00', '08:30:00']] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdAutoImportStart = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/autoImport/start',
    tags: ['Catalogs - Auto'],
    summary: 'Start Auto Import Manually',
    successStatus: 202,
    successDescription: 'Catalog importation started',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(LinksImportationGetImportationMonitoringLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdCatalogColumns = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/catalogColumns',
    tags: ['Catalogs - Catalog'],
    summary: 'Get catalog column list',
    successDescription: 'Catalog column list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(CatalogColumnListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdCatalogColumnsColumnIdRename = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/catalogColumns/{columnId}/rename',
    tags: ['Catalogs - Catalog'],
    summary: 'Change Catalog Column User Name',
    successStatus: 204,
    successDescription: 'Catalog column user name changed',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      userColumName: UserColumNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdCategories = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/categories',
    tags: ['Catalogs - Catalog'],
    summary: 'Get category list',
    successDescription: 'Categories',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(CategoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdCustomColumns = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/customColumns',
    tags: ['Catalogs - Catalog'],
    summary: 'Get custom column list',
    successDescription: 'Custom column list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(CustomColumnListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdCustomColumnsComputeExpression = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/customColumns/computeExpression',
    tags: ['Catalogs - Catalog'],
    summary: 'Compute the expression for this catalog.',
    successDescription: 'Compute an expression',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      encryptedExpression: EncryptedExpressionSchema,
      productValues: ProductValuesSchema,
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCatalogsStoreIdCustomColumnsColumnId = os
  .route({
    method: 'PUT',
    path: '/v2/user/catalogs/{storeId}/customColumns/{columnId}',
    tags: ['Catalogs - Catalog'],
    summary: 'Create or replace a custom column',
    successStatus: 204,
    successDescription: 'Custom column saved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      displayGroupName: DisplayGroupNameSchema,
      encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
      encryptedExpression: EncryptedExpressionSchema,
      userColumnName: UserColumNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserCatalogsStoreIdCustomColumnsColumnId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/catalogs/{storeId}/customColumns/{columnId}',
    tags: ['Catalogs - Catalog'],
    summary: 'Delete custom column',
    successStatus: 204,
    successDescription: 'Custom column deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdCustomColumnsColumnIdExpression = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/customColumns/{columnId}/expression',
    tags: ['Catalogs - Catalog'],
    summary: 'Get the encrypted custom column expression',
    successDescription: 'Encrypted expression',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCatalogsStoreIdCustomColumnsColumnIdExpression = os
  .route({
    method: 'PUT',
    path: '/v2/user/catalogs/{storeId}/customColumns/{columnId}/expression',
    tags: ['Catalogs - Catalog'],
    summary: 'Change custom column expression',
    successStatus: 204,
    successDescription: 'Custom column expression saved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
      encryptedExpression: EncryptedExpressionSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdCustomColumnsColumnIdRename = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/customColumns/{columnId}/rename',
    tags: ['Catalogs - Catalog'],
    summary: 'Change Custom Column User Name',
    successStatus: 204,
    successDescription: 'Custom column renamed',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      userColumName: UserColumNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportations = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations',
    tags: ['Catalogs - Importation Process'],
    summary: 'Get the latest catalog importation reporting',
    successDescription: 'The last importation reportings',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ImportationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsStart = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/start',
    tags: ['Catalogs - Importation Process'],
    summary: 'Start Manual Import',
    successStatus: 202,
    successDescription: 'Catalog importation started',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      duplicateProductSkuConfiguration: v.optional(DuplicateProductValueConfigurationSchema),
      input: InputConfigurationSchema,
    }),
  )
  .output(LinksImportationGetImportationMonitoringLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionId = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}',
    tags: ['Catalogs - Importation Process'],
    summary: 'Get the importation status',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ImportationMonitoringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCancel = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/cancel',
    tags: ['Catalogs - Importation Process'],
    summary: 'Cancel importation',
    successStatus: 204,
    successDescription: 'Catalog importation canceled',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Get detected catalog columns during this importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(DetectedCatalogColumnListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnId = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Configure catalog column',
    successStatus: 204,
    successDescription:
      'Catalog column configured. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      catalogColumn: CatalogColumnSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnore = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/ignore',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Ignore Column',
    successStatus: 204,
    successDescription:
      'Catalog column ignored. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMap = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/map',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Map catalog column to a BeezUP column',
    successStatus: 204,
    successDescription:
      'Catalog column mapped. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattend = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/reattend',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Reattend Column',
    successStatus: 204,
    successDescription:
      'Catalog column reattended. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmap = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/catalogColumns/{columnId}/unmap',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Unmap catalog column',
    successStatus: 204,
    successDescription:
      'Catalog Column unmapped. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommit = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/commit',
    tags: ['Catalogs - Importation Process'],
    summary: 'Commit Importation',
    successStatus: 204,
    successDescription: 'Catalog importation committed',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumns = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/commitColumns',
    tags: ['Catalogs - Importation Process'],
    summary: 'Commit columns',
    successStatus: 204,
    successDescription:
      'Columns configuration have been committed. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumns = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/configureRemainingCatalogColumns',
    tags: ['Catalogs - Importation Process'],
    summary: 'Configure remaining catalog columns',
    description: 'This operation should be used after you have mapped the required BeezUP Columns',
    successStatus: 204,
    successDescription:
      'Remaining catalog columns have been configured. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Get custom columns currently place in this importation',
    successDescription: 'Custom columns of current Importation successfully retrieved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ImportationCustomColumnListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId = os
  .route({
    method: 'PUT',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Create or replace a custom column',
    successStatus: 204,
    successDescription:
      'Custom column configured. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
      encryptedExpression: EncryptedExpressionSchema,
      userColumName: UserColumNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Delete Custom Column',
    successStatus: 204,
    successDescription: 'When the custom column for this importation is correctly deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/expression',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Get the encrypted custom column expression in this importation',
    successDescription: 'Encrypted expression',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMap = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/map',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Map custom column to a BeezUP column',
    successStatus: 204,
    successDescription:
      'Custom column mapped. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmap = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/customColumns/{columnId}/unmap',
    tags: ['Catalogs - Importation Catalog Info'],
    summary: 'Unmap custom column',
    successStatus: 204,
    successDescription:
      'Custom column unmapped. This operation has no impact on the current catalog until you commit the catalog importation.',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      columnId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/productSamples/{productSampleIndex}',
    tags: ['Catalogs - Importation Catalog Info'],
    summary:
      'Get the product sample related to this importation with all columns (catalog and custom)',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productSampleIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 99 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(99),
      ),
    }),
  )
  .output(ProductSampleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId =
  os
    .route({
      method: 'GET',
      path: '/v2/user/catalogs/{storeId}/importations/{executionId}/productSamples/{productSampleIndex}/customColumns/{columnId}',
      tags: ['Catalogs - Importation Catalog Info'],
      summary: 'Get product sample custom column value related to this importation.',
      description:
        '/!\\ Use this operation only when you just changed the custom column expression and you want to get a precise the property value. Otherwise use the operation Importation_GetProductSample which will give you all property values',
      successDescription: 'Product sample custom column value',
    })
    .input(
      v.object({
        storeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        executionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productSampleIndex: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(99),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: ['A value computed from a expression'] })))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdImportationsExecutionIdProductsList = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/products/list',
    tags: ['Catalogs - Importation Process'],
    summary: 'Importation Get Products Report',
    successDescription: 'Get Products Report Response',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      ean: v.optional(v.pipe(v.string(), v.description('Filter by EAN (equals)'))),
      errorCodes: v.optional(GetImportationProductsReportRequestErrorCodesSchema),
      mpn: v.optional(v.pipe(v.string(), v.description('Filter by MPN (equals)'))),
      pageNumber: BeezUPCommonPageNumberSchema,
      pageSize: BeezUPCommonPageSizeSchema,
      sku: v.optional(v.pipe(v.string(), v.description('Filter by Sku (equals)'))),
      title: v.optional(v.pipe(v.string(), v.description('Filter by Title (StartsWith)'))),
    }),
  )
  .output(GetImportationProductsReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdReport = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/report',
    tags: ['Catalogs - Importation Process'],
    summary: 'Importation Get Report',
    successDescription: 'Get Report Response',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(GetImportationReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/importations/{executionId}/technicalProgression',
    tags: ['Catalogs - Importation Process'],
    summary: 'Get technical progression',
    successDescription: 'When the technical progression is correctly retrived',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      executionId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ImportationTechnicalProgressionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdInputConfiguration = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/inputConfiguration',
    tags: ['Catalogs - Catalog'],
    summary: 'Get the last input configuration',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(LastManualImportInputConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdProducts = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/products',
    tags: ['Catalogs - Catalog'],
    summary: 'Get product by Sku',
    successDescription: 'Product',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      sku: v.string(),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCatalogsStoreIdProductsList = os
  .route({
    method: 'POST',
    path: '/v2/user/catalogs/{storeId}/products/list',
    tags: ['Catalogs - Catalog'],
    summary: 'Get product list',
    successDescription: 'Product list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      categoryPath: v.optional(BeezUPCommonCatalogCategoryPathSchema),
      columnIdList: v.optional(
        v.pipe(v.array(BeezUPCommonCatalogColumnIdSchema), v.minLength(1), v.maxLength(5)),
      ),
      ean: v.optional(
        v.pipe(
          v.string(),
          v.description('Search for product by ean'),
          v.metadata({ examples: ['MySku123'] }),
        ),
      ),
      exists: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Search for existing products or not. If null you will received both.'),
          v.metadata({ examples: ['true'] }),
        ),
      ),
      mpn: v.optional(
        v.pipe(
          v.string(),
          v.description('Search for product by mpn'),
          v.metadata({ examples: ['MySku123'] }),
        ),
      ),
      orderByCatalogColumnId: v.optional(BeezUPCommonCatalogColumnIdSchema),
      pageNumber: BeezUPCommonPageNumberSchema,
      pageSize: BeezUPCommonPageSizeSchema,
      productIdList: v.optional(
        v.pipe(
          v.array(BeezUPCommonProductIdSchema),
          v.description('Filter with a list of product identifier'),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.string(),
          v.description('Search for product by sku'),
          v.metadata({ examples: ['MySku123'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('Search for products containing this title'),
          v.metadata({ examples: ['Frigo'] }),
        ),
      ),
      withoutSubCategories: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Do not retrieve sub categories. By default, this value is set to false'),
          v.metadata({ examples: ['false'] }),
        ),
      ),
    }),
  )
  .output(ProductListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdProductsRandom = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/products/random',
    tags: ['Catalogs - Catalog'],
    summary: 'Get random product list',
    description: 'We will return 10 products randomly selected with all product values',
    successDescription: 'Random product list',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(RandomProductListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCatalogsStoreIdProductsProductId = os
  .route({
    method: 'GET',
    path: '/v2/user/catalogs/{storeId}/products/{productId}',
    tags: ['Catalogs - Catalog'],
    summary: 'Get product by ProductId',
    successDescription: 'Product',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogs = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/',
    tags: ['Channel Catalogs - Global'],
    summary: 'List all your current channel catalogs',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .output(ChannelCatalogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogs = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/',
    tags: ['Channel Catalogs - Global'],
    summary: 'Add a new channel catalog',
    successStatus: 201,
    successDescription: 'When the channel has been successfully added for this store',
  })
  .input(AddChannelCatalogRequestSchema)
  .output(LinksGetChannelCatalogLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsFilterOperators = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/filterOperators',
    tags: ['Channel Catalogs - Global'],
    summary: 'Get channel catalog filter operators',
    successDescription: 'Channel catalog  filter operator list',
  })
  .output(v.array(FilterOperatorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsProducts = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/products',
    tags: ['Channel Catalogs - Products'],
    summary: 'Get channel catalog products related to these channel catalogs',
    successDescription: 'The channel catalog product by channel catalog',
  })
  .input(ChannelCatalogProductByChannelCatalogRequestSchema)
  .output(ChannelCatalogProductByChannelCatalogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogId = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}',
    tags: ['Channel Catalogs - Global'],
    summary: 'Get the channel catalog information',
    successDescription: 'Channel catalog',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelCatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserChannelCatalogsChannelCatalogId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/channelCatalogs/{channelCatalogId}',
    tags: ['Channel Catalogs - Global'],
    summary: 'Delete the channel catalog',
    successStatus: 204,
    successDescription: 'Channel catalog deleted',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdCategories = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/categories',
    tags: ['Channel Catalogs - Categories'],
    summary: 'Get channel catalog categories',
    successDescription: 'Channel catalog category mappings',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelCatalogCategoryConfigurationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigure = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/categories/configure',
    tags: ['Channel Catalogs - Categories'],
    summary: 'Configure channel catalog category',
    successStatus: 204,
    successDescription: 'Channel catalog category configured',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      channelCatalogCategories: v.array(ChannelCatalogCategoryConfigurationSchema),
      overrideSubCategoryMappings: v.pipe(
        v.boolean(),
        v.description(
          'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
        ),
        v.metadata({ examples: ['true'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMapping = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/categories/disableMapping',
    tags: ['Channel Catalogs - Categories'],
    summary: 'Disable a channel catalog category mapping',
    successStatus: 204,
    successDescription: 'Channel catalog category mapping disabled',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMapping = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/categories/reenableMapping',
    tags: ['Channel Catalogs - Categories'],
    summary: 'Reenable a channel catalog category mapping',
    successStatus: 204,
    successDescription: 'Channel catalog category mapping reenabled',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserChannelCatalogsChannelCatalogIdColumnMappings = os
  .route({
    method: 'PUT',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/columnMappings',
    tags: ['Channel Catalogs - Column Mappings'],
    summary: 'Configure channel catalog column mappings',
    successStatus: 204,
    successDescription: 'Channel catalog column mappings configured',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdDisable = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/disable',
    tags: ['Channel Catalogs - Settings'],
    summary: 'Disable a channel catalog',
    successStatus: 204,
    successDescription: 'Channel catalog disabled',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdEnable = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/enable',
    tags: ['Channel Catalogs - Settings'],
    summary: 'Enable a channel catalog',
    successStatus: 204,
    successDescription: 'Channel catalog enabled',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdExclusionFilters = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters',
    tags: ['Channel Catalogs - Exclusion Filters'],
    summary: 'Get channel catalog exclusion filters',
    successDescription: 'Channel catalog exclusion filter list',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ExclusionFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserChannelCatalogsChannelCatalogIdExclusionFilters = os
  .route({
    method: 'PUT',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/exclusionFilters',
    tags: ['Channel Catalogs - Exclusion Filters'],
    summary: 'Configure channel catalog exclusion filters',
    successStatus: 204,
    successDescription: 'Channel catalog exclusion filter list configured',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdExportationsCache = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/exportations/cache',
    tags: ['Channel Catalogs - Exportations'],
    summary: 'Get the exportation cache information',
    successDescription: 'Channel catalog exportation cache information',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelCatalogExportCacheInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClear = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/exportations/cache/clear',
    tags: ['Channel Catalogs - Exportations'],
    summary: 'Clear the exportation cache',
    successStatus: 204,
    successDescription: 'Channel catalog exportation cache cleared',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdExportationsHistory = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/exportations/history',
    tags: ['Channel Catalogs - Exportations'],
    summary: 'Get the exportation history',
    successDescription: 'Channel catalog exportation history',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 25, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(25),
        v.maxValue(100),
      ),
    }),
  )
  .output(ChannelCatalogExportationHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdProducts = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products',
    tags: ['Channel Catalogs - Products'],
    summary: 'Get channel catalog product information list',
    successDescription: 'Channel catalog product information',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      catalogCategoryFilter: v.optional(BeezUPCommonCatalogCategoryFilterSchema),
      channelCategoryFilter: v.optional(BeezUPCommonChannelCategoryFilterSchema),
      criteria: ProductSetVisibilityCriteriaSchema,
      overridden: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Search overridden products. If null the filter will not be taken in account.',
          ),
          v.metadata({ examples: ['true'] }),
        ),
      ),
      pageNumber: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.metadata({ examples: ['1'] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(100),
        ),
        v.metadata({ examples: ['100'] }),
      ),
      productFilters: v.optional(ChannelCatalogProductFiltersSchema),
    }),
  )
  .output(ChannelCatalogProductInfoListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdProductsCounters = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/counters',
    tags: ['Channel Catalogs - Products'],
    summary: "Get channel catalog products' counters",
    successDescription: "Channel catalog products' counters",
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelCatalogProductsCountersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdProductsExport = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/export',
    tags: ['Channel Catalogs - Products'],
    summary: 'Export channel catalog product information list',
    successDescription: 'Channel catalog product information list exported',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      format: v.picklist(['xlsx', 'csv']),
      catalogCategoryFilter: v.optional(BeezUPCommonCatalogCategoryFilterSchema),
      channelCategoryFilter: v.optional(BeezUPCommonChannelCategoryFilterSchema),
      criteria: ProductSetVisibilityCriteriaSchema,
      overridden: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Search overridden products. If null the filter will not be taken in account.',
          ),
          v.metadata({ examples: ['true'] }),
        ),
      ),
      pageNumber: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.metadata({ examples: ['1'] }),
      ),
      pageSize: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(100),
        ),
        v.metadata({ examples: ['100'] }),
      ),
      productFilters: v.optional(ChannelCatalogProductFiltersSchema),
    }),
  )
  .output(BeezUPCommonLink3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductId = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}',
    tags: ['Channel Catalogs - Products'],
    summary: 'Get channel catalog product information',
    successDescription: 'Channel catalog product information',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelCatalogProductInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisable = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/disable',
    tags: ['Channel Catalogs - Products Optimisation'],
    summary: 'Disable channel catalog product',
    description:
      'By default a all your catalog products are exposed to the channel.\nYou can disable a product by using this operation.\n/!\\ In case of massive optimisation we recommand you to use the analytics api\n',
    successStatus: 204,
    successDescription: 'Channel catalog product disabled',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverrides = os
  .route({
    method: 'PUT',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides',
    tags: ['Channel Catalogs - Products Overrides'],
    summary: 'Override channel catalog product values',
    successStatus: 204,
    successDescription: 'Channel catalog product overriden',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy = os
  .route({
    method: 'GET',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy',
    tags: ['Channel Catalogs - Products Overrides'],
    summary: 'Get channel catalog product value override compatibilities status',
    successStatus: 204,
    successDescription: 'placeholder. will be completed soon.',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/copy',
    tags: ['Channel Catalogs - Products Overrides'],
    summary: 'Copy channel catalog product value override',
    successStatus: 204,
    successDescription: 'Channel catalog product value override deleted',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnId =
  os
    .route({
      method: 'DELETE',
      path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/overrides/{channelColumnId}',
      tags: ['Channel Catalogs - Products Overrides'],
      summary: 'Delete a specific channel catalog product value override',
      successStatus: 204,
      successDescription: 'Channel catalog product value override deleted',
    })
    .input(
      v.object({
        channelCatalogId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        productId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        channelColumnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenable = os
  .route({
    method: 'POST',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/products/{productId}/reenable',
    tags: ['Channel Catalogs - Products Optimisation'],
    summary: 'Reenable channel catalog product',
    description:
      'By default a all your catalog products are exposed to the channel.\nYou can reenable a product by using this operation.\n/!\\ In case of massive optimisation we recommand you to use the analytics api\n',
    successStatus: 204,
    successDescription: 'Channel catalog product reenabled',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      productId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserChannelCatalogsChannelCatalogIdSettingsCost = os
  .route({
    method: 'PUT',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/settings/cost',
    tags: ['Channel Catalogs - Settings'],
    summary: 'Configure channel catalog cost settings',
    successStatus: 204,
    successDescription: 'Channel catalog cost settings configured',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      costType: CostTypeSchema,
      globalCostValue: v.optional(
        v.pipe(
          v.number(),
          v.description('In case of global cost type, you have to indicate the cost value.'),
          v.metadata({ examples: ['10.21'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserChannelCatalogsChannelCatalogIdSettingsGeneral = os
  .route({
    method: 'PUT',
    path: '/v2/user/channelCatalogs/{channelCatalogId}/settings/general',
    tags: ['Channel Catalogs - Settings'],
    summary: 'Configure channel catalog general settings',
    successStatus: 204,
    successDescription: 'Channel catalog general settings configured',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      acceptToPublishInfo: v.pipe(
        v.boolean(),
        v.description(
          'If true then you authorize disclosure of my statistics generated from clicks and sales',
        ),
        v.metadata({ examples: ['true'] }),
      ),
      activeBeezUPTracking: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Activate BeezUP tracking for my statistics (checked by default)'),
        v.metadata({ examples: ['true'] }),
      ),
      doNotExportOutOfStockProducts: v.pipe(
        v.boolean(),
        v.description(
          'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
        ),
        v.metadata({ examples: ['true'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannels = os
  .route({
    method: 'GET',
    path: '/v2/user/channels/',
    tags: ['Channels - Channels Global'],
    summary: 'List all available channel for this store',
    successDescription: 'Available channel list for this store',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.array(ChannelHeaderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/v2/user/channels/{channelId}',
    tags: ['Channels - Channels Global'],
    summary: 'Get channel information',
    successDescription: 'Channel information',
  })
  .input(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserChannelsChannelIdCategories = os
  .route({
    method: 'GET',
    path: '/v2/user/channels/{channelId}/categories',
    tags: ['Channels - Channels Global'],
    summary: 'Get channel categories',
    successDescription: 'Channel categories',
  })
  .input(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelRootCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserChannelsChannelIdColumns = os
  .route({
    method: 'POST',
    path: '/v2/user/channels/{channelId}/columns',
    tags: ['Channels - Channels Global'],
    summary: 'Get channel columns',
    successDescription: 'Channel columns',
  })
  .input(
    v.object({
      channelId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.array(ChannelColumnSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomer = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/',
    tags: ['Customer - Global'],
    summary: 'The index of all operations and LOV',
  })
  .output(CustomerIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerAccount = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/account',
    tags: ['Customer - Account'],
    summary: 'Get user account information',
    successDescription: 'User account information',
  })
  .output(AccountInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerAccountActivate = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/account/activate',
    tags: ['Customer - Account'],
    summary: 'Activate the user account',
    successStatus: 204,
    successDescription: 'User account activated.',
  })
  .input(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerAccountChangeEmail = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/account/changeEmail',
    tags: ['Customer - Account'],
    summary: 'Change user email',
    successStatus: 204,
    successDescription: 'Email updated',
  })
  .input(ChangeEmailRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerAccountChangePassword = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/account/changePassword',
    tags: ['Customer - Account'],
    summary: 'Change user password',
    successStatus: 204,
    successDescription: 'Password updated',
  })
  .input(ChangePasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCustomerAccountCompanyInfo = os
  .route({
    method: 'PUT',
    path: '/v2/user/customer/account/companyInfo',
    tags: ['Customer - Account'],
    summary: 'Change company information',
    successStatus: 204,
    successDescription: 'Company information saved',
  })
  .input(CompanyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerAccountCreditCardInfo = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/account/creditCardInfo',
    tags: ['Customer - Account'],
    summary: 'Get credit card information',
    successDescription: 'User credit card information',
  })
  .output(CreditCardInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCustomerAccountCreditCardInfo = os
  .route({
    method: 'PUT',
    path: '/v2/user/customer/account/creditCardInfo',
    tags: ['Customer - Account'],
    summary: 'Save user credit card info',
    successStatus: 202,
    successDescription:
      'The credit card information has been accepted for processing, the authorization will be processed shortly.',
  })
  .input(CreditCardInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCustomerAccountPersonalInfo = os
  .route({
    method: 'PUT',
    path: '/v2/user/customer/account/personalInfo',
    tags: ['Customer - Account'],
    summary: 'Save user personal information',
    successStatus: 204,
    successDescription: 'User account information updated',
  })
  .input(PersonalInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerAccountProfilePictureInfo = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/account/profilePictureInfo',
    tags: ['Customer - Account'],
    summary: 'Get profile picture information',
    successDescription: 'Profile picture information',
  })
  .output(ProfilePictureInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserCustomerAccountProfilePictureInfo = os
  .route({
    method: 'PUT',
    path: '/v2/user/customer/account/profilePictureInfo',
    tags: ['Customer - Account'],
    summary: 'Change user picture information',
    successStatus: 204,
    successDescription: 'User profile picture information saved.',
  })
  .input(ProfilePictureInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerAccountResendEmailActivation = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/account/resendEmailActivation',
    tags: ['Customer - Account'],
    summary: 'Resend email activation',
    successStatus: 204,
    successDescription: 'Email activation resent',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerBillingPeriods = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/billingPeriods',
    tags: ['Customer - Contracts'],
    summary: 'Get billing periods conditions',
    successDescription: 'Get the billing periods conditions',
  })
  .output(BillingPeriodListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerContracts = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/contracts',
    tags: ['Customer - Contracts'],
    summary: 'Get contract list',
    successDescription: 'Contract list',
  })
  .output(ContractsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerContracts = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/contracts',
    tags: ['Customer - Contracts'],
    summary: 'Create a new contract',
    description:
      'Now you are ready to create your contract. Before that, please ensure that you check the offer with the same request parameterts. /offers\n',
    successDescription: 'New contract has been created. Some warnings can be present in response.',
  })
  .input(CreateContractSchema)
  .output(CreateContractResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerContractsCurrentDisableAutoRenewal = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/contracts/current/disableAutoRenewal',
    tags: ['Customer - Contracts'],
    summary: 'Schedule termination of your current contract at the end of the commitment.',
    description:
      'By default your contract are automatically renew. By calling this operation you can disable the auto renewal.',
    successStatus: 204,
    successDescription: 'Your current contract termination has been scheduled',
  })
  .input(TerminateContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerContractsCurrentReenableAutoRenewal = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/contracts/current/reenableAutoRenewal',
    tags: ['Customer - Contracts'],
    summary: 'Reactivate your terminated contract.',
    description: 'By calling this operation you can re-enable the auto renewal.',
    successStatus: 204,
    successDescription: 'Your current contract has been resumed',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserCustomerContractsNext = os
  .route({
    method: 'DELETE',
    path: '/v2/user/customer/contracts/next',
    tags: ['Customer - Contracts'],
    summary: 'Delete your next contract',
    successStatus: 204,
    successDescription: 'Next contract has been deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerFriendsUserId = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/friends/{userId}',
    tags: ['Customer - Friends'],
    summary: 'Get friend information',
    successDescription: 'Get friend info',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(UserFriendInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerInvoices = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/invoices',
    tags: ['Customer - Invoices'],
    summary: 'Get all your invoices',
    successDescription: 'Get all invoices of a customer',
  })
  .output(InvoiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerOffers = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/offers',
    tags: ['Customer - Contracts'],
    summary: 'Get all standard offers',
    successDescription: 'Get all standard offers',
  })
  .output(StandardOffersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerOffers = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/offers',
    tags: ['Customer - Contracts'],
    summary: 'Get offer pricing',
    description:
      'Get the offer pricing then you can create your contract with the same request parameters. /v2/user/customer/contracts\n',
    successDescription: 'Get the offer proposal considering your current contract',
  })
  .input(OfferRequestSchema)
  .output(OfferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerSecurityLogout = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/security/logout',
    tags: ['Customer - Security'],
    summary: 'Log out the current user from go2',
    description: 'Log out the current user from go2',
    successStatus: 204,
    successDescription: 'User logout',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerStores = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/stores',
    tags: ['Customer - Stores'],
    summary: 'Get store list',
    successDescription: 'Store list',
  })
  .output(StoreListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerStores = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/stores',
    tags: ['Customer - Stores'],
    summary: 'Create a new store',
    successStatus: 201,
    successDescription:
      'The store has been created successfully. The http header Location contains the new resource url. The body contains the link to the new resource.',
  })
  .input(CreateStoreRequestSchema)
  .output(LinksGetStoreLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerStoresStoreId = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/stores/{storeId}',
    tags: ['Customer - Stores'],
    summary: "Get store's information",
    successDescription: 'The store information',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(StoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserCustomerStoresStoreId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/customer/stores/{storeId}',
    tags: ['Customer - Stores'],
    summary: 'Delete a store',
    successStatus: 204,
    successDescription: 'Store deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2UserCustomerStoresStoreId = os
  .route({
    method: 'PATCH',
    path: '/v2/user/customer/stores/{storeId}',
    tags: ['Customer - Stores'],
    summary: "Update some store's information.",
    description: "Update some store's information. FYI, you cannot change the country.\n",
    successStatus: 204,
    successDescription: 'Store updated',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      name: StoreNameSchema,
      sectors: StoreSectorsSchema,
      url: StoreUrlSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerStoresStoreIdAlerts = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/stores/{storeId}/alerts',
    tags: ['Customer - Alerts'],
    summary: "Get store's alerts",
    successDescription: 'User account alerts information',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(StoreAlertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerStoresStoreIdAlerts = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/stores/{storeId}/alerts',
    tags: ['Customer - Alerts'],
    summary: 'Save store alerts',
    description:
      'You just have to send the alert you want to update, does not need all alerts. (PARTIAL UPDATE ACCEPTED)',
    successStatus: 204,
    successDescription: 'Store alerts saved',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerStoresStoreIdRights = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/stores/{storeId}/rights',
    tags: ['Customer - Rights'],
    summary: "Get store's rights",
    successDescription: "The store's rights",
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(v.array(FunctionalityRightInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerStoresStoreIdShares = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/stores/{storeId}/shares',
    tags: ['Customer - Shares'],
    summary: 'Get shares related to this store',
    successDescription: 'The sharing list of the store',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(StoreSharesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserCustomerStoresStoreIdShares = os
  .route({
    method: 'POST',
    path: '/v2/user/customer/stores/{storeId}/shares',
    tags: ['Customer - Shares'],
    summary: 'Share a store to another user',
    successStatus: 204,
    successDescription: 'Store shared',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserCustomerStoresStoreIdSharesUserId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/customer/stores/{storeId}/shares/{userId}',
    tags: ['Customer - Shares'],
    summary: 'Delete a share of a store to another user',
    successStatus: 204,
    successDescription: 'Share deleted',
  })
  .input(
    v.object({
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserCustomerZendeskToken = os
  .route({
    method: 'GET',
    path: '/v2/user/customer/zendeskToken',
    tags: ['Customer - Security'],
    summary: 'Zendesk token',
    description:
      'Zendesk token - Generates a JWT token to access BeezUP restricted Help Center in SSO as described here: https://support.zendesk.com/hc/en-us/articles/222874768-Using-restricted-Help-Center-content-with-the-Web-Widget',
    successDescription: 'A JWT token to connect the Zendesk Web Widget',
  })
  .output(ZendeskTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserLegacyTrackingChannelCatalogs = os
  .route({
    method: 'GET',
    path: '/v2/user/legacyTracking/channelCatalogs/',
    tags: ['Channel Catalogs - Legacy Tracking - Global'],
    summary: 'List all your current channel catalogs configured to use legacy tracking format',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .output(LegacyTrackingChannelCatalogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserLegacyTrackingChannelCatalogsChannelCatalogId = os
  .route({
    method: 'GET',
    path: '/v2/user/legacyTracking/channelCatalogs/{channelCatalogId}',
    tags: ['Channel Catalogs - Legacy Tracking - Global'],
    summary: 'Get the channel catalog configured to use legacy tracking format information',
    successDescription: 'Channel catalog configured to use legacy tracking format',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(LegacyTrackingChannelCatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrate = os
  .route({
    method: 'POST',
    path: '/v2/user/legacyTracking/channelCatalogs/{channelCatalogId}/migrate',
    tags: ['Channel Catalogs - Legacy Tracking - Global'],
    summary: 'Migrate a channel catalog to current tracking format',
    successStatus: 204,
    successDescription: 'Channel catalog migrated',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserLov = os
  .route({
    method: 'GET',
    path: '/v2/user/lov/',
    tags: ['User - List of Values - LOV'],
    summary: 'Get all list names',
    successDescription: 'Get the list names',
  })
  .output(UserLovIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserLovListName = os
  .route({
    method: 'GET',
    path: '/v2/user/lov/{listName}',
    tags: ['User - List of Values - LOV'],
    summary: 'Get the list of values related to this list name',
    successDescription: 'The list of values',
  })
  .input(v.object({ listName: v.string() }))
  .output(UserListOfValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesChannelcatalogs = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/channelcatalogs/',
    tags: ['Marketplaces - Channel catalogs - Global'],
    summary: 'Get your marketplace channel catalog list',
    successDescription: 'Marketplace channel catalog list',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .output(MarketplaceChannelCatalogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory =
  os
    .route({
      method: 'GET',
      path: '/v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/history',
      tags: ['Marketplaces - Channel catalogs - Publications'],
      summary: 'Fetch the publication history for an account, sorted by descending start date',
      successDescription: 'Successfully fetched channel catalog settings',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        channelCatalogId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(10),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        publicationTypes: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'PublishProducts',
              'PublishOffers',
              'Unpublish',
              'PublishRelationshipsEnum',
              'PublishProductImagesEnum',
              'PublishInventoryEnum',
              'PublishPricingEnum',
            ]),
          ),
        ),
      }),
    )
    .output(AccountPublicationsSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublish =
  os
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/channelcatalogs/publications/{marketplaceTechnicalCode}/{accountId}/publish',
      tags: ['Marketplaces - Channel catalogs - Publications'],
      summary: '[PREVIEW] Launch a publication of the catalog to the marketplace',
      successStatus: 202,
      successDescription: 'Publication request accepted',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        feedType: FeedTypeSchema,
        publicationStrategyKind: PublicationStrategyKindSchema,
        withUnpublish: v.pipe(
          v.boolean(),
          v.description(
            'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/properties',
    tags: ['Marketplaces - Channel catalogs - Settings'],
    summary: 'Get the marketplace properties for a channel catalog',
    successDescription: 'Successfully fetched channel catalog properties',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      redirectionPageUrl: v.pipe(v.string(), v.url()),
    }),
  )
  .output(ChannelCatalogMarketplacePropertiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings',
    tags: ['Marketplaces - Channel catalogs - Settings'],
    summary: 'Get the marketplace settings for a channel catalog',
    successDescription: 'Successfully fetched channel catalog settings',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(ChannelCatalogMarketplaceSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/channelcatalogs/{channelCatalogId}/settings',
    tags: ['Marketplaces - Channel catalogs - Settings'],
    summary: 'Save new marketplace settings for a channel catalog',
    description: 'Allow you to configure your marketplace settings.\nPartial update accepted.\n',
    successStatus: 204,
    successDescription: 'Successfully saved channel catalog marketplace settings',
  })
  .input(
    v.object({
      channelCatalogId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
      settings: ChannelCatalogMarketplaceSettingArraySchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrders = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/',
    tags: ['Marketplaces - Orders - Global'],
    summary: '[DEPRECATED] Get all actions you can do on the order API',
    deprecated: true,
    successDescription: 'Order index',
  })
  .output(OrderIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersAutomaticTransitions = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/automaticTransitions',
    tags: ['Marketplaces - Orders - AutoTransitions'],
    summary: 'Get list of configured automatic Order status transitions',
    successDescription:
      'Successfully fetched list of configured automatic Order status transitions',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .output(AutomaticTransitionInfoListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersAutomaticTransitions = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/automaticTransitions',
    tags: ['Marketplaces - Orders - AutoTransitions'],
    summary: 'Configure new or existing automatic Order status transition',
    successStatus: 204,
    successDescription:
      'Successfully confirugred new or existing automatic Order status transition',
  })
  .input(ConfigureAutomaticTransitionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/batches/changeOrders/{changeOrderType}',
    tags: ['Marketplaces - Orders - Batches'],
    summary:
      '[DEPRECATED] Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
    description:
      'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
    deprecated: true,
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(
    v.object({
      changeOrderType: v.string(),
      userName: v.string(),
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      changeOrders: v.pipe(
        v.array(ChangeOrderListRequestItemSchema),
        v.description('The change order operations'),
      ),
    }),
  )
  .output(BatchOrderOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos',
    tags: ['Marketplaces - Orders - Batches'],
    summary:
      "[DEPRECATED] Send a batch of operations to clear an Order's merchant information (max 100 items per call)",
    description: 'The purpose of this operation is to reduce the amount of request to the API.',
    deprecated: true,
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(ClearMerchantOrderInfoListRequestSchema)
  .output(BatchOrderOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos',
    tags: ['Marketplaces - Orders - Batches'],
    summary:
      "[DEPRECATED] Send a batch of operations to set an Order's merchant information  (max 100 items per call)",
    description: 'The purpose of this operation is to reduce the amount of request to the API.',
    deprecated: true,
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(SetMerchantOrderInfoListRequestSchema)
  .output(BatchOrderOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersExportations = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/exportations',
    tags: ['Marketplaces - Orders - Exports'],
    summary: 'Get a paginated list of Order report exportations',
    successDescription: 'Successfully fetched the list of Order report exportations',
  })
  .input(
    v.object({
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 25, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(25),
        v.maxValue(100),
      ),
      storeId: v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    }),
  )
  .output(OrderExportationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersExportations = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/exportations',
    tags: ['Marketplaces - Orders - Exports'],
    summary: 'Request a new Order report exportation to be generated',
    description:
      'A new file will be generated containing a summary of all the Orders matching the requested filter settings.',
    successStatus: 202,
    successDescription: 'Successfully requested new Order report exportation generation',
  })
  .input(ExportOrderListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersHarvest = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/harvest',
    tags: ['Marketplaces - Orders - Global'],
    summary: '[DEPRECATED] Send harvest request to all your marketplaces',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Successfully sent harvest request to all marketplaces',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersInvoicesGenerate = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/invoices/generate',
    tags: ['OM Invoice - API - Generation'],
    summary: 'Generate an Order Invoice batch',
    successStatus: 202,
    successDescription:
      'The locations of the generated invoice. Might take a few seconds to be available',
  })
  .input(v.object({ userName: v.string() }))
  .output(GenerateBatchOrderInvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersInvoicesGetPdfInvoice = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
    tags: ['OM Invoice - API - Generation'],
    summary: 'Returns the PDF version of the invoice',
    successDescription: 'The PDF version of the HTML invoice URL in the request',
  })
  .input(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersInvoicesSettingsDesign = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/invoices/settings/design',
    tags: ['OM Invoice - API - Settings'],
    summary: 'Get Order Invoice design settings',
    successDescription: 'Design successfully retrieved',
  })
  .output(OrderInvoiceDesignSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserMarketplacesOrdersInvoicesSettingsDesign = os
  .route({
    method: 'PUT',
    path: '/v2/user/marketplaces/orders/invoices/settings/design',
    tags: ['OM Invoice - API - Settings'],
    summary: 'Save Order Invoice design settings',
    successStatus: 204,
    successDescription: 'Design successfully saved',
  })
  .input(OrderInvoiceDesignSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersInvoicesSettingsDesignPreview = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/invoices/settings/design/preview',
    tags: ['OM Invoice - API - Settings'],
    summary: 'View a preview an Order Invoice using custom design settings',
    successDescription: 'Design Preview successfully retrieved',
  })
  .input(OrderInvoiceDesignSettingsSchema)
  .output(GetOrderInvoiceDesignPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersInvoicesSettingsGeneral = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/invoices/settings/general',
    tags: ['OM Invoice - API - Settings'],
    summary: 'Get Order Invoice general settings',
    successDescription: 'Settings successfully retrieved',
  })
  .output(GetOrderInvoiceGeneralSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2UserMarketplacesOrdersInvoicesSettingsGeneral = os
  .route({
    method: 'PUT',
    path: '/v2/user/marketplaces/orders/invoices/settings/general',
    tags: ['OM Invoice - API - Settings'],
    summary: 'Save Order Invoice general settings',
    successStatus: 204,
    successDescription: 'General Settings successfully saved',
  })
  .input(OrderInvoiceGeneralSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerate =
  os
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/generate',
      tags: ['OM Invoice - API - Generation'],
      summary: 'Generate an Order Invoice',
      successStatus: 202,
      successDescription: 'Request Accepted.',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.string(),
        beezUPOrderUUID: v.string(),
        userName: v.string(),
        invoiceSequenceNumber: v.optional(InvoiceSequenceNumberSchema),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreview =
  os
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/invoices/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderUUID}/preview',
      tags: ['OM Invoice - API - Generation'],
      summary: 'View a preview an Order Invoice',
      successDescription: 'Order Invoice preview successfully returned.',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.string(),
        beezUPOrderUUID: v.string(),
        invoiceSequenceNumber: v.optional(InvoiceSequenceNumberSchema),
      }),
    )
    .output(PreviewOrderInvoiceResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersListFull = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/list/full',
    tags: ['Marketplaces - Orders - List'],
    summary:
      '[DEPRECATED] Get a paginated list of all Orders with all Order and Order Item(s) properties',
    description:
      'DEPRECATED - Use /orders/v3 instead\nThe purpose of this operation is to reduce the amount of request to the API.\\\n\\\nPrevious implmentation of this feature only returned a partial (light) version of the Orders. The purpose of this API is to reduce the number of incoming requests by returning the complete (full) Order and Order Item(s) properties.\n',
    deprecated: true,
    successDescription: 'Successfully fetched the full list of Orders',
  })
  .input(OrderListRequestSchema)
  .output(OrderListFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersListLight = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/list/light',
    tags: ['Marketplaces - Orders - List'],
    summary: '[DEPRECATED] Get a paginated list of all Orders without details',
    description: 'Use /orders/v3 instead',
    deprecated: true,
    successDescription: 'Successfully fetched the list of Orders',
  })
  .input(OrderListRequestSchema)
  .output(OrderListLightSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersStatus = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/status',
    tags: ['Marketplaces - Orders - Global'],
    summary:
      '[DEPRECATED] Get current synchronization status between your marketplaces and BeezUP accounts',
    description: 'Use /orders/v3',
    deprecated: true,
    successDescription: 'Successfully fetched current synchronization status',
  })
  .input(
    v.object({
      storeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .output(AccountSynchronizationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersSubscriptions = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/subscriptions/',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Get the subscription list',
    successDescription: 'The subscription list',
  })
  .output(v.array(SubscriptionIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Get a subscription to the orders',
    successDescription: 'Subscription info',
  })
  .input(v.object({ id: v.string() }))
  .output(SubscriptionIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersSubscriptionsId = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Creates a subscription to the orders',
    description:
      'Please take a look at this sequence diagram to understand the subscription process to follow [here](https://www.websequencediagrams.com/files/render?link=SBYbeIc8NGshk6ooCbmjoBLIMl4fIGO1xjJbPBQAglBo0n6BwEReh7NXQiPSjOTX)',
    successStatus: 202,
    successDescription: 'Subscription creation accepted',
  })
  .input(
    v.object({
      id: v.string(),
      merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
      merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
      merchantEmailAlert: v.optional(EmailSchema),
      name: SubscriptionNameSchema,
      targetUrl: HttpUrlSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2UserMarketplacesOrdersSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Delete a subscription to the orders',
    successStatus: 202,
    successDescription: 'Subscription deletion accepted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersSubscriptionsIdActivate = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}/activate',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Activate a subscription to the orders',
    description:
      'At this moment, BeezUP will ensure that your callback url is respecting this specification: \n- https://app.swaggerhub.com/apis/BeezUP/public_marketplaces_orders_subscriptions_consumer-dev/1.0#/Subscriptions/Verification\n\nAfter that we will send you the orders related to your subscription, respecting this specification: \n- https://app.swaggerhub.com/apis/BeezUP/public_marketplaces_orders_subscriptions_consumer-dev/1.0#/Subscriptions/PushOrders\n',
    successStatus: 202,
    successDescription: 'Subscription activation accepted',
  })
  .input(
    v.object({
      id: v.string(),
      recoverBeginPeriodOrderLastModificationUtcDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
          ),
        ),
      ),
      recoverEndPeriodOrderLastModificationUtcDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersSubscriptionsIdDeactivate = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}/deactivate',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Deactivate a subscription to the orders',
    successStatus: 202,
    successDescription: 'Subscription deactivation accepted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersSubscriptionsIdReporting = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}/reporting',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Get the push reporting related to this subscription',
    successDescription: 'Subscription push reporting info',
  })
  .input(
    v.object({
      id: v.string(),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(v.array(SubscriptionPushReportingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersSubscriptionsIdRetry = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/subscriptions/{id}/retry',
    tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
    summary: 'Force retry push orders immediatly',
    description:
      'In case your subscription consumption is unavailable and your subscription is still active you can ask to retry immediatly to push orders instead of waiting the next scheduled retry date',
    successStatus: 202,
    successDescription: 'Retry push orders request accepted',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
    tags: ['Marketplaces - Orders - Order'],
    summary: '[DEPRECATED] DEPRECATED - Get full Order and Order Item(s) properties',
    description: 'DEPRECATED - Use /orders/v3 instead',
    deprecated: true,
    successDescription: 'Successfully fetched Order and Order Item(s) properties',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo =
  os
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
      tags: ['Marketplaces - Orders - Order'],
      summary: "[DEPRECATED] Clear an Order's merchant information",
      deprecated: true,
      successStatus: 204,
      successDescription: 'Successfully cleared Order merchant order info set',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest = os
  .route({
    method: 'POST',
    path: '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
    tags: ['Marketplaces - Orders - Order'],
    summary: '[DEPRECATED] Send harvest request for a single Order',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Successfully sent Order harvest request',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory = os
  .route({
    method: 'GET',
    path: '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history',
    tags: ['Marketplaces - Orders - Order'],
    summary: "[DEPRECATED] Get an Order's harvest and change history",
    deprecated: true,
    successDescription: 'Successfully fetched Order history',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OrderHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo =
  os
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
      tags: ['Marketplaces - Orders - Order'],
      summary: "[DEPRECATED] Set an Order's merchant information",
      deprecated: true,
      successStatus: 204,
      successDescription: 'Successfully set Order merchant order info set',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        order_MerchantOrderId: OrderMerchantOrderIdSchema,
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType =
  os
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
      tags: ['Marketplaces - Orders - Order'],
      summary: '[DEPRECATED] Change your marketplace Order Information (accept, ship, etc.)',
      deprecated: true,
      successStatus: 202,
      successDescription: 'Order change request accepted',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        changeOrderType: v.string(),
        userName: v.string(),
        testMode: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
