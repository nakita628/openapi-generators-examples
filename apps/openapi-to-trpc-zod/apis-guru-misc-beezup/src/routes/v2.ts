import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  BeezUPCommonChannelColumnIdSchema,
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
  ChangeOrderRequestSchema,
  ChangePasswordRequestSchema,
  ChannelCatalogCategoryConfigurationListSchema,
  ChannelCatalogCategoryConfigurationSchema,
  ChannelCatalogColumnMappingListSchema,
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
  ExclusionFiltersSchema,
  ExportOrderListRequestSchema,
  FeedTypeSchema,
  FilterOperatorSchema,
  FriendEmailSchema,
  FunctionalityRightInfoSchema,
  GenerateBatchOrderInvoiceRequestSchema,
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
  OptimiseAllRequestSchema,
  OptimiseRequestSchema,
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
  ProductOverridesSchema,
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
  ReportByCategoryRequestSchema,
  ReportByCategoryResponseSchema,
  ReportByChannelRequestSchema,
  ReportByChannelResponseSchema,
  ReportByDayPerStoreResponseSchema,
  ReportByDayRequestSchema,
  ReportByDayResponseSchema,
  ReportByProductRequestSchema,
  ReportByProductResponseSchema,
  ReportFilterListSchema,
  ReportFilterParametersSchema,
  ReportFilterSchema,
  RuleExecutionReportingsSchema,
  RuleListSchema,
  RuleSchema,
  SaveStoreAlertsRequestSchema,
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2PublicChannels: t.procedure.output(PublicChannelIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PublicChannelsCountryIsoCode: t.procedure
    .input(z.object({ countryIsoCode: z.string() }))
    .output(PublicChannelInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PublicLov: t.procedure.output(PublicLovIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PublicLovListName: t.procedure
    .input(z.object({ listName: z.string() }))
    .output(PublicListOfValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityLogin: t.procedure
    .input(LoginRequestSchema)
    .output(ApiCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PublicSecurityLostpassword: t.procedure.input(BeezUPCommonEmailSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2PublicSecurityRegister: t.procedure.input(RegisterRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAnalytics: t.procedure.output(AnalyticsIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserAnalyticsReportsByday: t.procedure
    .input(ReportByDayRequestSchema)
    .output(ReportByDayPerStoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsTrackingStatus: t.procedure.output(TrackingStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAnalyticsStoreId: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(AnalyticsStoreIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsAllActionName: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
        body: OptimiseAllRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionName: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        catalogCategoryId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
        body: z
          .array(z.guid())
          .length(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionName: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        channelId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionName: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        productId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
        body: z
          .array(z.guid())
          .length(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ examples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsCopy: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        channelIdSource: BeezUPCommonChannelIdSchema,
        channelIdTarget: BeezUPCommonChannelIdSchema,
        keepExistingOptimisation: z
          .boolean()
          .meta({
            description: 'If true the existing optimisation will be kept',
            examples: ['false'],
          }),
      }),
    )
    .output(CopyOptimisationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdOptimisationsActionName: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        actionName: z.enum(['reenable', 'disable']),
        body: OptimiseRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsBycategory: t.procedure
    .input(z.object({ storeId: z.guid(), body: ReportByCategoryRequestSchema }))
    .output(ReportByCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsBychannel: t.procedure
    .input(z.object({ storeId: z.guid(), body: ReportByChannelRequestSchema }))
    .output(ReportByChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsByday: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        advancedFilters: ReportAdvancedFiltersSchema.exactOptional(),
        beginPeriodUtcDate: z.iso
          .date()
          .meta({
            description: 'The begin date of the period for the report',
            examples: ['2006-11-20T00:00:00Z'],
          }),
        catalogCategoryId: BeezUPCommonCatalogCategoryIdSchema.exactOptional(),
        channelIds: z
          .array(BeezUPCommonChannelIdSchema)
          .meta({
            description: 'Indicate the channel identifier list',
            examples: [['2dc136a7-0d3d-4cc9-a825-a28a42c53e28']],
          })
          .exactOptional(),
        endPeriodUtcDate: z.iso
          .date()
          .meta({
            description: 'The end date of the period for the report',
            examples: ['2006-12-20T00:00:00Z'],
          }),
        productId: BeezUPCommonProductIdSchema.exactOptional(),
      }),
    )
    .output(ReportByDayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdReportsByproduct: t.procedure
    .input(z.object({ storeId: z.guid(), body: ReportByProductRequestSchema }))
    .output(ReportByProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdReportsFilters: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(ReportFilterListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(z.object({ storeId: z.guid(), reportFilterId: z.guid() }))
    .output(ReportFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        reportFilterId: z.guid(),
        parameters: ReportFilterParametersSchema,
        reportFilterName: z
          .string()
          .meta({ description: 'Report filter name', examples: ['My report filter'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterId: t.procedure
    .input(z.object({ storeId: z.guid(), reportFilterId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRules: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(RuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRules: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        endUtcDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The end validity utc date of the rule',
            examples: ['2017-09-30T10:42:40.001Z'],
          })
          .exactOptional(),
        optimisationActionName: OptimisationActionNameSchema,
        reportFilterId: z
          .guid()
          .meta({
            description: 'The report filter to use for the rule',
            examples: ['fb19c53c-2f63-4262-9d94-2d7faa500acd'],
          }),
        ruleName: z.string().meta({ description: 'The name of the rule', examples: ['My rule'] }),
        startUtcDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The start validity utc date of the rule',
            examples: ['2016-08-29T09:12:33.001Z'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRulesExecutions: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        pageNumber: z.int().min(1).default(1),
        pageSize: z.int().min(10).max(100).default(10),
      }),
    )
    .output(RuleExecutionReportingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRun: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UserAnalyticsStoreIdRulesRuleId: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        ruleId: z.guid(),
        endUtcDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Not required. The end validity utc date of the rule',
            examples: ['2016-08-29T09:12:33.001Z'],
          })
          .exactOptional(),
        ruleName: z
          .string()
          .meta({ description: 'The name of the rule', examples: ['My Rule Renamed'] }),
        startUtcDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Not required. The start validity utc date of the rule.',
            examples: ['2016-08-29T09:12:33.001Z'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdDisable: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdEnable: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdMovedown: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdMoveup: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserAnalyticsStoreIdRulesRuleIdRun: t.procedure
    .input(z.object({ storeId: z.guid(), ruleId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingClicks: t.procedure
    .input(
      z.object({ storeId: z.guid(), count: z.int().min(5).max(100).default(100).exactOptional() }),
    )
    .output(TrackedClicksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingExternalorders: t.procedure
    .input(
      z.object({ storeId: z.guid(), count: z.int().min(5).max(100).default(100).exactOptional() }),
    )
    .output(TrackedExternalOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingOrders: t.procedure
    .input(
      z.object({ storeId: z.guid(), count: z.int().min(5).max(100).default(100).exactOptional() }),
    )
    .output(TrackedOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserAnalyticsStoreIdTrackingStatus: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(StoreTrackingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogs: t.procedure.output(CatalogIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCatalogsBeezupColumns: t.procedure
    .output(z.array(BeezUPColumnConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsImportations: t.procedure
    .output(ImportationsPerStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreId: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(CatalogStoreIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdAutoImport: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(AutoImportConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdAutoImport: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportActivate: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportPause: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportResume: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportSchedulingInterval: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        interval: z
          .string()
          .regex(
            /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
          )
          .meta({
            description: 'Indicate the interval in time span. (i.e. "04:00:00" for every 4 hours)',
            examples: ['04:00:00'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportSchedulingSchedules: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        localTimeZoneName: z
          .string()
          .default('Romance Standard Time')
          .meta({
            description: 'If null the local time zone name will be "Romance Standard Time"',
            examples: ['Romance Standard Time'],
          })
          .exactOptional(),
        schedules: z
          .array(
            z
              .string()
              .regex(
                /(00:1[5-9])|(00:[2-5][0-9])|(0[1-9]:[0-5][0-9])|(1[0-9]:[0-5][0-9])|(2[0-3]:[0-5][0-9])/,
              ),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Indicate the time span you want to import your catalog. (i.e. "21:00:00" to import your catalog at 9PM)',
            examples: [['21:00:00', '23:00:00', '08:30:00']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdAutoImportStart: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(LinksImportationGetImportationMonitoringLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCatalogColumns: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(CatalogColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCatalogColumnsColumnIdRename: t.procedure
    .input(z.object({ storeId: z.guid(), columnId: z.guid(), userColumName: UserColumNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCategories: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(CategoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCustomColumns: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(CustomColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCustomColumnsComputeExpression: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        encryptedExpression: EncryptedExpressionSchema,
        productValues: ProductValuesSchema,
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdCustomColumnsColumnId: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        columnId: z.guid(),
        displayGroupName: DisplayGroupNameSchema,
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
        userColumnName: UserColumNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdCustomColumnsColumnId: t.procedure
    .input(z.object({ storeId: z.guid(), columnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: t.procedure
    .input(z.object({ storeId: z.guid(), columnId: z.guid() }))
    .output(z.string().meta({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        columnId: z.guid(),
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdCustomColumnsColumnIdRename: t.procedure
    .input(z.object({ storeId: z.guid(), columnId: z.guid(), userColumName: UserColumNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportations: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(ImportationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsStart: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        duplicateProductSkuConfiguration: DuplicateProductValueConfigurationSchema.exactOptional(),
        input: InputConfigurationSchema,
      }),
    )
    .output(LinksImportationGetImportationMonitoringLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionId: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .output(ImportationMonitoringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCancel: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .output(DetectedCatalogColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnId: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        columnId: z.guid(),
        catalogColumn: CatalogColumnSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnore: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMap: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        columnId: z.guid(),
        beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattend: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmap: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommit: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumns: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumns: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .output(ImportationCustomColumnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        columnId: z.guid(),
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
        userColumName: UserColumNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }))
    .output(z.string().meta({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMap: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        columnId: z.guid(),
        beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmap: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid(), columnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        productSampleIndex: z.int32().min(0).max(99),
      }),
    )
    .output(ProductSampleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId:
    t.procedure
      .input(
        z.object({
          storeId: z.guid(),
          executionId: z.guid(),
          productSampleIndex: z.int32().min(0).max(99),
          columnId: z.guid(),
        }),
      )
      .output(z.string().meta({ examples: ['A value computed from a expression'] }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserCatalogsStoreIdImportationsExecutionIdProductsList: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        executionId: z.guid(),
        ean: z.string().meta({ description: 'Filter by EAN (equals)' }).exactOptional(),
        errorCodes: GetImportationProductsReportRequestErrorCodesSchema.exactOptional(),
        mpn: z.string().meta({ description: 'Filter by MPN (equals)' }).exactOptional(),
        pageNumber: BeezUPCommonPageNumberSchema,
        pageSize: BeezUPCommonPageSizeSchema,
        sku: z.string().meta({ description: 'Filter by Sku (equals)' }).exactOptional(),
        title: z.string().meta({ description: 'Filter by Title (StartsWith)' }).exactOptional(),
      }),
    )
    .output(GetImportationProductsReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdReport: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .output(GetImportationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression: t.procedure
    .input(z.object({ storeId: z.guid(), executionId: z.guid() }))
    .output(ImportationTechnicalProgressionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdInputConfiguration: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(LastManualImportInputConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProducts: t.procedure
    .input(z.object({ storeId: z.guid(), sku: z.string() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCatalogsStoreIdProductsList: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        categoryPath: BeezUPCommonCatalogCategoryPathSchema.exactOptional(),
        columnIdList: z.array(BeezUPCommonCatalogColumnIdSchema).min(1).max(5).exactOptional(),
        ean: z
          .string()
          .meta({ description: 'Search for product by ean', examples: ['MySku123'] })
          .exactOptional(),
        exists: z
          .boolean()
          .meta({
            description: 'Search for existing products or not. If null you will received both.',
            examples: ['true'],
          })
          .exactOptional(),
        mpn: z
          .string()
          .meta({ description: 'Search for product by mpn', examples: ['MySku123'] })
          .exactOptional(),
        orderByCatalogColumnId: BeezUPCommonCatalogColumnIdSchema.exactOptional(),
        pageNumber: BeezUPCommonPageNumberSchema,
        pageSize: BeezUPCommonPageSizeSchema,
        productIdList: z
          .array(BeezUPCommonProductIdSchema)
          .meta({ description: 'Filter with a list of product identifier' })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: 'Search for product by sku', examples: ['MySku123'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Search for products containing this title', examples: ['Frigo'] })
          .exactOptional(),
        withoutSubCategories: z
          .boolean()
          .meta({
            description: 'Do not retrieve sub categories. By default, this value is set to false',
            examples: ['false'],
          })
          .exactOptional(),
      }),
    )
    .output(ProductListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProductsRandom: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(RandomProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCatalogsStoreIdProductsProductId: t.procedure
    .input(z.object({ storeId: z.guid(), productId: z.guid() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogs: t.procedure
    .input(z.object({ storeId: z.guid().exactOptional() }))
    .output(ChannelCatalogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogs: t.procedure
    .input(AddChannelCatalogRequestSchema)
    .output(LinksGetChannelCatalogLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsFilterOperators: t.procedure
    .output(z.array(FilterOperatorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsProducts: t.procedure
    .input(ChannelCatalogProductByChannelCatalogRequestSchema)
    .output(ChannelCatalogProductByChannelCatalogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogId: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(ChannelCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserChannelCatalogsChannelCatalogId: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdCategories: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(ChannelCatalogCategoryConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigure: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        channelCatalogCategories: z.array(ChannelCatalogCategoryConfigurationSchema),
        overrideSubCategoryMappings: z
          .boolean()
          .meta({
            description:
              'Great feature! In case of mapping to parent channel category, you can ask to override the mapping of all sub channel category to this catalog category path',
            examples: ['true'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMapping: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMapping: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdColumnMappings: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), body: ChannelCatalogColumnMappingListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdDisable: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdEnable: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExclusionFilters: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(ExclusionFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdExclusionFilters: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), body: ExclusionFiltersSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExportationsCache: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(ChannelCatalogExportCacheInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClear: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdExportationsHistory: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        pageNumber: z.int32().min(1),
        pageSize: z.int32().min(25).max(100),
      }),
    )
    .output(ChannelCatalogExportationHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProducts: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        catalogCategoryFilter: BeezUPCommonCatalogCategoryFilterSchema.exactOptional(),
        channelCategoryFilter: BeezUPCommonChannelCategoryFilterSchema.exactOptional(),
        criteria: ProductSetVisibilityCriteriaSchema,
        overridden: z
          .boolean()
          .meta({
            description:
              'Search overridden products. If null the filter will not be taken in account.',
            examples: ['true'],
          })
          .exactOptional(),
        pageNumber: z
          .int32()
          .min(1)
          .meta({ examples: ['1'] }),
        pageSize: z
          .int32()
          .min(100)
          .meta({ examples: ['100'] }),
        productFilters: ChannelCatalogProductFiltersSchema.exactOptional(),
      }),
    )
    .output(ChannelCatalogProductInfoListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsCounters: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(ChannelCatalogProductsCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsExport: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        format: z.enum(['xlsx', 'csv']),
        catalogCategoryFilter: BeezUPCommonCatalogCategoryFilterSchema.exactOptional(),
        channelCategoryFilter: BeezUPCommonChannelCategoryFilterSchema.exactOptional(),
        criteria: ProductSetVisibilityCriteriaSchema,
        overridden: z
          .boolean()
          .meta({
            description:
              'Search overridden products. If null the filter will not be taken in account.',
            examples: ['true'],
          })
          .exactOptional(),
        pageNumber: z
          .int32()
          .min(1)
          .meta({ examples: ['1'] }),
        pageSize: z
          .int32()
          .min(100)
          .meta({ examples: ['100'] }),
        productFilters: ChannelCatalogProductFiltersSchema.exactOptional(),
      }),
    )
    .output(BeezUPCommonLink3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductId: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), productId: z.guid() }))
    .output(ChannelCatalogProductInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisable: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), productId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverrides: t.procedure
    .input(
      z.object({ channelCatalogId: z.guid(), productId: z.guid(), body: ProductOverridesSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), productId: z.guid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), productId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnId: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), productId: z.guid(), channelColumnId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenable: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), productId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdSettingsCost: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        costType: CostTypeSchema,
        globalCostValue: z
          .number()
          .meta({
            description: 'In case of global cost type, you have to indicate the cost value.',
            examples: ['10.21'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserChannelCatalogsChannelCatalogIdSettingsGeneral: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        acceptToPublishInfo: z
          .boolean()
          .meta({
            description:
              'If true then you authorize disclosure of my statistics generated from clicks and sales',
            examples: ['true'],
          }),
        activeBeezUPTracking: z
          .boolean()
          .default(true)
          .meta({
            description: 'Activate BeezUP tracking for my statistics (checked by default)',
            examples: ['true'],
          }),
        doNotExportOutOfStockProducts: z
          .boolean()
          .meta({
            description:
              'Do not export "out of stock" products. Note: this option is not taken into account by the counter.\n',
            examples: ['true'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannels: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(z.array(ChannelHeaderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelsChannelId: t.procedure
    .input(z.object({ channelId: z.guid() }))
    .output(ChannelInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserChannelsChannelIdCategories: t.procedure
    .input(z.object({ channelId: z.guid() }))
    .output(ChannelRootCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserChannelsChannelIdColumns: t.procedure
    .input(z.object({ channelId: z.guid(), body: z.array(BeezUPCommonChannelColumnIdSchema) }))
    .output(z.array(ChannelColumnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomer: t.procedure.output(CustomerIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerAccount: t.procedure.output(AccountInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerAccountActivate: t.procedure.input(z.guid()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerAccountChangeEmail: t.procedure.input(ChangeEmailRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerAccountChangePassword: t.procedure
    .input(ChangePasswordRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountCompanyInfo: t.procedure.input(CompanyInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerAccountCreditCardInfo: t.procedure
    .output(CreditCardInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountCreditCardInfo: t.procedure.input(CreditCardInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2UserCustomerAccountPersonalInfo: t.procedure.input(PersonalInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerAccountProfilePictureInfo: t.procedure
    .output(ProfilePictureInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserCustomerAccountProfilePictureInfo: t.procedure
    .input(ProfilePictureInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerAccountResendEmailActivation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerBillingPeriods: t.procedure.output(BillingPeriodListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerContracts: t.procedure.output(ContractsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerContracts: t.procedure
    .input(CreateContractSchema)
    .output(CreateContractResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerContractsCurrentDisableAutoRenewal: t.procedure
    .input(TerminateContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerContractsCurrentReenableAutoRenewal: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2UserCustomerContractsNext: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerFriendsUserId: t.procedure
    .input(z.object({ userId: z.guid() }))
    .output(UserFriendInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerInvoices: t.procedure.output(InvoiceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerOffers: t.procedure.output(StandardOffersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerOffers: t.procedure
    .input(OfferRequestSchema)
    .output(OfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerSecurityLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserCustomerStores: t.procedure.output(StoreListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2UserCustomerStores: t.procedure
    .input(CreateStoreRequestSchema)
    .output(LinksGetStoreLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreId: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCustomerStoresStoreId: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UserCustomerStoresStoreId: t.procedure
    .input(
      z.object({
        storeId: z.guid(),
        name: StoreNameSchema,
        sectors: StoreSectorsSchema,
        url: StoreUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdAlerts: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(StoreAlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStoresStoreIdAlerts: t.procedure
    .input(z.object({ storeId: z.guid(), body: SaveStoreAlertsRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdRights: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(z.array(FunctionalityRightInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerStoresStoreIdShares: t.procedure
    .input(z.object({ storeId: z.guid() }))
    .output(StoreSharesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserCustomerStoresStoreIdShares: t.procedure
    .input(z.object({ storeId: z.guid(), body: FriendEmailSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserCustomerStoresStoreIdSharesUserId: t.procedure
    .input(z.object({ storeId: z.guid(), userId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserCustomerZendeskToken: t.procedure.output(ZendeskTokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserLegacyTrackingChannelCatalogs: t.procedure
    .input(z.object({ storeId: z.guid().exactOptional() }))
    .output(LegacyTrackingChannelCatalogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLegacyTrackingChannelCatalogsChannelCatalogId: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(LegacyTrackingChannelCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrate: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserLov: t.procedure.output(UserLovIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserLovListName: t.procedure
    .input(z.object({ listName: z.string() }))
    .output(UserListOfValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogs: t.procedure
    .input(z.object({ storeId: z.guid().exactOptional() }))
    .output(MarketplaceChannelCatalogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.int32(),
          channelCatalogId: z.guid().exactOptional(),
          count: z.int32().min(10).max(100).default(10).exactOptional(),
          publicationTypes: z.array(
            z.enum([
              'PublishProducts',
              'PublishOffers',
              'Unpublish',
              'PublishRelationshipsEnum',
              'PublishProductImagesEnum',
              'PublishInventoryEnum',
              'PublishPricingEnum',
            ]),
          ),
        }),
      )
      .output(AccountPublicationsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublish:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.int32(),
          feedType: FeedTypeSchema,
          publicationStrategyKind: PublicationStrategyKindSchema,
          withUnpublish: z
            .boolean()
            .meta({
              description:
                'In full publication strategy kind, for some marktetplace, you can ask to unpublish or not your existing feeds on the markeptlace absent from your exported catalog.',
            }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties: t.procedure
    .input(z.object({ channelCatalogId: z.guid(), redirectionPageUrl: z.url() }))
    .output(ChannelCatalogMarketplacePropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: t.procedure
    .input(z.object({ channelCatalogId: z.guid() }))
    .output(ChannelCatalogMarketplaceSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: t.procedure
    .input(
      z.object({
        channelCatalogId: z.guid(),
        settings: ChannelCatalogMarketplaceSettingArraySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrders: t.procedure.output(OrderIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserMarketplacesOrdersAutomaticTransitions: t.procedure
    .input(z.object({ storeId: z.guid().exactOptional() }))
    .output(AutomaticTransitionInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersAutomaticTransitions: t.procedure
    .input(ConfigureAutomaticTransitionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      z.object({
        changeOrderType: z.string(),
        userName: z.string(),
        testMode: z.boolean().default(false).exactOptional(),
        changeOrders: z
          .array(ChangeOrderListRequestItemSchema)
          .meta({ description: 'The change order operations' }),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos: t.procedure
    .input(ClearMerchantOrderInfoListRequestSchema)
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos: t.procedure
    .input(SetMerchantOrderInfoListRequestSchema)
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersExportations: t.procedure
    .input(
      z.object({
        pageNumber: z.int32().min(1),
        pageSize: z.int32().min(25).max(100),
        storeId: z.guid(),
      }),
    )
    .output(OrderExportationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersExportations: t.procedure
    .input(ExportOrderListRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersHarvest: t.procedure
    .input(z.object({ storeId: z.guid().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesGenerate: t.procedure
    .input(z.object({ userName: z.string(), body: GenerateBatchOrderInvoiceRequestSchema }))
    .output(GenerateBatchOrderInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesGetPdfInvoice: t.procedure
    .input(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersInvoicesSettingsDesign: t.procedure
    .output(OrderInvoiceDesignSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserMarketplacesOrdersInvoicesSettingsDesign: t.procedure
    .input(OrderInvoiceDesignSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesSettingsDesignPreview: t.procedure
    .input(OrderInvoiceDesignSettingsSchema)
    .output(GetOrderInvoiceDesignPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersInvoicesSettingsGeneral: t.procedure
    .output(GetOrderInvoiceGeneralSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2UserMarketplacesOrdersInvoicesSettingsGeneral: t.procedure
    .input(OrderInvoiceGeneralSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerate:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.string(),
          beezUPOrderUUID: z.string(),
          userName: z.string(),
          invoiceSequenceNumber: InvoiceSequenceNumberSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreview:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.string(),
          beezUPOrderUUID: z.string(),
          invoiceSequenceNumber: InvoiceSequenceNumberSchema.exactOptional(),
        }),
      )
      .output(PreviewOrderInvoiceResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersListFull: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersListLight: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListLightSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersStatus: t.procedure
    .input(z.object({ storeId: z.guid().exactOptional() }))
    .output(AccountSynchronizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptions: t.procedure
    .output(z.array(SubscriptionIndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SubscriptionIndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        merchantApplicationName: SubscriptionMerchantApplicationNameSchema,
        merchantApplicationVersion: SubscriptionMerchantApplicationVersionSchema,
        merchantEmailAlert: EmailSchema.exactOptional(),
        name: SubscriptionNameSchema,
        targetUrl: HttpUrlSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UserMarketplacesOrdersSubscriptionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdActivate: t.procedure
    .input(
      z.object({
        id: z.string(),
        recoverBeginPeriodOrderLastModificationUtcDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If set, the date must be in the past the subscription will recover existing orders using the begin period order last modification date. If not set then you will receive new/updated orders in real-time.',
          })
          .exactOptional(),
        recoverEndPeriodOrderLastModificationUtcDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If end period set, first the date must be in the past, the subscription will recover existing orders using the begin and the end period order last modification date. \nIf end period is not set and the begin period is set, then you will recover existing orders from the past using the begin period last modification date and after than you will continue to receive new/updated orders in real-time.\nIf begin/end period are not set then you will receive new/updated orders in real-time.\nREMARK: The begin period is required if the end period is fulfilled.\nREMARK: If the end period is order last modification date is indicated then once we have push all orders to your target url the subscription will be desactivated.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdDeactivate: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersSubscriptionsIdReporting: t.procedure
    .input(
      z.object({
        id: z.string(),
        pageNumber: z.int().min(1).exactOptional(),
        pageSize: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(z.array(SubscriptionPushReportingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersSubscriptionsIdRetry: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.int32(),
          beezUPOrderId: z.uuid(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .output(OrderHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.int32(),
          beezUPOrderId: z.uuid(),
          order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
          order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
          order_MerchantOrderId: OrderMerchantOrderIdSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.int32(),
          beezUPOrderId: z.uuid(),
          changeOrderType: z.string(),
          userName: z.string(),
          testMode: z.boolean().default(false).exactOptional(),
          body: ChangeOrderRequestSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
