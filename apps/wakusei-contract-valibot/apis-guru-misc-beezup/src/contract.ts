import { oc } from '@orpc/contract'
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
  ChangeOrderListRequestItemV2Schema,
  ChangeOrderReportingSchema,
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
  OMReadyMarketplaceBusinessCodeResponseSchema,
  OfferRequestSchema,
  OfferSchema,
  OptimisationActionNameSchema,
  OrderExportationsSchema,
  OrderHistorySchema,
  OrderIdentifierSchema,
  OrderIndexSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderInvoiceGeneralSettingsSchema,
  OrderListFullSchema,
  OrderListFullWithLinksSchema,
  OrderListLightSchema,
  OrderListLightWithLinksSchema,
  OrderListRequestSchema,
  OrderMerchantECommerceSoftwareNameSchema,
  OrderMerchantECommerceSoftwareVersionSchema,
  OrderMerchantOrderIdSchema,
  OrderSchema,
  OrderWithLinksSchema,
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
  SetMerchantOrderInfoListRequestItemSchema,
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
} from './components'

export const contract = {
  postOrdersV3BatchesChangeOrders: oc
    .route({
      method: 'POST',
      path: '/orders/v3/batches/changeOrders',
      tags: ['Marketplaces - Orders V3 - Batches'],
      summary:
        'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
      description:
        'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
      successStatus: 202,
      successDescription:
        'Succesfully received and processed batched operations. Please check response to see the status per operation.',
    })
    .input(
      v.object({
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
    .output(BatchOrderOperationResponseSchema),
  postOrdersV3BatchesChangeOrdersChangeOrderType: oc
    .route({
      method: 'POST',
      path: '/orders/v3/batches/changeOrders/{changeOrderType}',
      tags: ['Marketplaces - Orders V3 - Batches'],
      summary:
        'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
      description:
        'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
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
          v.array(ChangeOrderListRequestItemV2Schema),
          v.description('The change order operations'),
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema),
  postOrdersV3BatchesClearMerchantOrderInfos: oc
    .route({
      method: 'POST',
      path: '/orders/v3/batches/clearMerchantOrderInfos',
      tags: ['Marketplaces - Orders V3 - Batches'],
      summary:
        "Send a batch of operations to clear an Order's merchant information (max 100 items per call)",
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      successStatus: 202,
      successDescription:
        'Succesfully received and processed batched operations. Please check response to see the status per operation.',
    })
    .input(
      v.object({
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
        orders: v.pipe(
          v.pipe(
            v.array(OrderIdentifierSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.metadata({
            examples: [
              [
                { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema),
  postOrdersV3BatchesSetMerchantOrderInfos: oc
    .route({
      method: 'POST',
      path: '/orders/v3/batches/setMerchantOrderInfos',
      tags: ['Marketplaces - Orders V3 - Batches'],
      summary:
        "Send a batch of operations to set an Order's merchant information  (max 100 items per call)",
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      successStatus: 202,
      successDescription:
        'Succesfully received and processed batched operations. Please check response to see the status per operation.',
    })
    .input(
      v.object({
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
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        orders: v.pipe(
          v.pipe(
            v.array(SetMerchantOrderInfoListRequestItemSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.metadata({
            examples: [
              [
                {
                  accountId: '1234',
                  beezUPOrderId: '8D47FF1427A26B064ca98e95f644361ada5a5be0bbb3b53',
                  marketplaceTechnicalCode: 'Amazon',
                  order_MerchantOrderId: 'BX1234',
                },
                {
                  accountId: '5678',
                  beezUPOrderId: '8D47FF149F213D055f26e3c413e4c9ba5c5cfda460547a4',
                  marketplaceTechnicalCode: 'Amazon',
                  order_MerchantOrderId: 'BX5678',
                },
                {
                  accountId: '9876',
                  beezUPOrderId: '8D47FF150217B60bdec05ab61c445d1a59e3da050b52823',
                  marketplaceTechnicalCode: 'Ebay',
                  order_MerchantOrderId: 'BX9876',
                },
              ],
            ],
          }),
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema),
  postOrdersV3Harvest: oc
    .route({
      method: 'POST',
      path: '/orders/v3/harvest',
      tags: ['Marketplaces - Orders V3 - Global'],
      summary: 'Send harvest request to all your marketplaces',
      successStatus: 202,
      successDescription: 'Successfully sent harvest request to all marketplaces',
    })
    .input(v.object({ storeId: v.optional(v.string()) })),
  postOrdersV3ListFull: oc
    .route({
      method: 'POST',
      path: '/orders/v3/list/full',
      tags: ['Marketplaces - Orders V3 - List'],
      summary: 'Get a paginated list of all Orders with all Order and Order Item(s) properties',
      description:
        'The purpose of this operation is to reduce the amount of request to the API.\\\n\\\nPrevious implmentation of this feature only returned a partial (light) version of the Orders. The purpose of this API is to reduce the number of incoming requests by returning the complete (full) Order and Order Item(s) properties.\n',
      successDescription: 'Successfully fetched the full list of Orders',
    })
    .input(OrderListRequestSchema)
    .output(OrderListFullWithLinksSchema),
  postOrdersV3ListLight: oc
    .route({
      method: 'POST',
      path: '/orders/v3/list/light',
      tags: ['Marketplaces - Orders V3 - List'],
      summary: 'Get a paginated list of all Orders without details',
      successDescription: 'Successfully fetched the list of Orders',
    })
    .input(OrderListRequestSchema)
    .output(OrderListLightWithLinksSchema),
  getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode: oc
    .route({
      method: 'GET',
      path: '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
      tags: ['Marketplaces - Orders V3 - Global'],
      description: 'Get the list of MarketplaceBusinessCode ready for Order Management',
      successDescription: 'Successfully fetched current synchronization status',
    })
    .input(
      v.object({
        storeIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(OMReadyMarketplaceBusinessCodeResponseSchema),
  getOrdersV3Status: oc
    .route({
      method: 'GET',
      path: '/orders/v3/status',
      tags: ['Marketplaces - Orders V3 - Global'],
      description:
        'Get current synchronization status between your marketplaces and BeezUP accounts',
      successDescription:
        'Successfully fetched the list of MarketplaceBusinessCode ready for Order Management',
    })
    .input(
      v.object({
        storeIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(AccountSynchronizationListSchema),
  postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest: oc
    .route({
      method: 'POST',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/harvest',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: 'Send harvest request for an Account',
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
        marketplaceOrderId: v.optional(v.string()),
        beezUPOrderId: v.optional(v.string()),
      }),
    ),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: oc
    .route({
      method: 'GET',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: 'Get full Order and Order Item(s) properties',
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
    .output(OrderWithLinksSchema),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo: oc
    .route({
      method: 'POST',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: "Clear an Order's merchant information",
      successStatus: 202,
      successDescription: 'Clear Order merchant order info accepted',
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
    ),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: oc
    .route({
      method: 'POST',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: 'Send harvest request for a single Order',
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
    ),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: oc
    .route({
      method: 'GET',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: "Get an Order's harvest and change history",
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
    .output(OrderHistorySchema),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID: oc
    .route({
      method: 'GET',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history/{orderChangeExecutionUUID}',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: 'Get the order change reporting',
      description: 'This operation will help you to know the status of your order change operation',
      successDescription: 'Successfully fetched Order change reporting',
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
        orderChangeExecutionUUID: v.string(),
      }),
    )
    .output(ChangeOrderReportingSchema),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo: oc
    .route({
      method: 'POST',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: "Set an Order's merchant information",
      successStatus: 202,
      successDescription: 'Set Order merchant order info accepted',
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
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        order_MerchantOrderId: OrderMerchantOrderIdSchema,
      }),
    ),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType: oc
    .route({
      method: 'POST',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: 'Change your marketplace Order Information (accept, ship, etc.)',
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
    ),
  getV2PublicChannels: oc
    .route({
      method: 'GET',
      path: '/v2/public/channels/',
      tags: ['Public - Channels - Public Channels'],
      summary: 'Get public channel index',
      description:
        'Use this operation to get the correct link to the channels and to the list of values',
      successDescription: 'Channel list regrouped by country and links to list of values',
    })
    .output(PublicChannelIndexSchema),
  getV2PublicChannelsCountryIsoCode: oc
    .route({
      method: 'GET',
      path: '/v2/public/channels/{countryIsoCode}',
      tags: ['Public - Channels - Public Channels'],
      summary: 'The channel list for one country',
      successDescription: 'The channel list for one country',
    })
    .input(v.object({ countryIsoCode: v.string() }))
    .output(PublicChannelInfoListSchema),
  getV2PublicLov: oc
    .route({
      method: 'GET',
      path: '/v2/public/lov/',
      tags: ['Public - List of Values - LOV'],
      summary: 'Get all list names',
      successDescription: 'Get the list names',
    })
    .output(PublicLovIndexSchema),
  getV2PublicLovListName: oc
    .route({
      method: 'GET',
      path: '/v2/public/lov/{listName}',
      tags: ['Public - List of Values - LOV'],
      summary: 'Get the list of values related to this list name',
      successDescription: 'The list of values',
    })
    .input(v.object({ listName: v.string() }))
    .output(PublicListOfValuesResponseSchema),
  postV2PublicSecurityLogin: oc
    .route({
      method: 'POST',
      path: '/v2/public/security/login',
      tags: ['Public - Security - Security'],
      summary: 'Login',
      description: 'User Login - The login will give your tokens',
      successDescription: 'Your tokens',
    })
    .input(LoginRequestSchema)
    .output(ApiCredentialsSchema),
  postV2PublicSecurityLostpassword: oc
    .route({
      method: 'POST',
      path: '/v2/public/security/lostpassword',
      tags: ['Public - Security - Security'],
      summary: 'Lost password',
      description: 'Lost password - Your password will be regenerated and sent to your email',
      successStatus: 204,
      successDescription: 'New password sent',
    })
    .input(BeezUPCommonEmailSchema),
  postV2PublicSecurityRegister: oc
    .route({
      method: 'POST',
      path: '/v2/public/security/register',
      tags: ['Public - Security - Security'],
      summary: 'User Registration',
      description: 'User Registration - Create a new user on BeezUP',
      successStatus: 204,
      successDescription: 'Customer registered',
    })
    .input(RegisterRequestSchema),
  getV2UserAnalytics: oc
    .route({
      method: 'GET',
      path: '/v2/user/analytics/',
      tags: ['Analytics - Global'],
      summary: 'Get the Analytics API operation index',
      successDescription: 'Analytics API operation index',
    })
    .output(AnalyticsIndexSchema),
  postV2UserAnalyticsReportsByday: oc
    .route({
      method: 'POST',
      path: '/v2/user/analytics/reports/byday',
      tags: ['Analytics - Statistics'],
      summary: 'Get the report by day for a StoreId',
      description: 'Get the report by day for a StoreId',
      successDescription: 'Your reporting by day',
    })
    .input(ReportByDayRequestSchema)
    .output(ReportByDayPerStoreResponseSchema),
  getV2UserAnalyticsTrackingStatus: oc
    .route({
      method: 'GET',
      path: '/v2/user/analytics/tracking/status',
      tags: ['Analytics - Tracking'],
      summary: 'Get the global synchronization status of clicks and orders',
      description:
        'Clicks and orders are eventually consistent. \\\nThis operation gets the current global state of projections.\n',
      successDescription: 'The tracking status informations',
    })
    .output(TrackingStatusSchema),
  getV2UserAnalyticsStoreId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(AnalyticsStoreIndexSchema),
  postV2UserAnalyticsStoreIdOptimisationsAllActionName: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: v.picklist(['reenable', 'disable']),
      }),
    ),
  postV2UserAnalyticsStoreIdOptimisationsBycategoryCatalogCategoryIdActionName: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        catalogCategoryId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: v.picklist(['reenable', 'disable']),
      }),
    ),
  postV2UserAnalyticsStoreIdOptimisationsBychannelChannelIdActionName: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        channelId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: v.picklist(['reenable', 'disable']),
      }),
    ),
  postV2UserAnalyticsStoreIdOptimisationsByproductProductIdActionName: oc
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
        actionName: v.picklist(['reenable', 'disable']),
      }),
    ),
  postV2UserAnalyticsStoreIdOptimisationsCopy: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(CopyOptimisationResponseSchema),
  postV2UserAnalyticsStoreIdOptimisationsActionName: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        actionName: v.picklist(['reenable', 'disable']),
      }),
    ),
  postV2UserAnalyticsStoreIdReportsBycategory: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ReportByCategoryResponseSchema),
  postV2UserAnalyticsStoreIdReportsBychannel: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ReportByChannelResponseSchema),
  postV2UserAnalyticsStoreIdReportsByday: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(ReportByDayResponseSchema),
  postV2UserAnalyticsStoreIdReportsByproduct: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ReportByProductResponseSchema),
  getV2UserAnalyticsStoreIdReportsFilters: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ReportFilterListSchema),
  getV2UserAnalyticsStoreIdReportsFiltersReportFilterId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        reportFilterId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ReportFilterSchema),
  putV2UserAnalyticsStoreIdReportsFiltersReportFilterId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        reportFilterId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        parameters: ReportFilterParametersSchema,
        reportFilterName: v.pipe(
          v.string(),
          v.description('Report filter name'),
          v.metadata({ examples: ['My report filter'] }),
        ),
      }),
    ),
  deleteV2UserAnalyticsStoreIdReportsFiltersReportFilterId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        reportFilterId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserAnalyticsStoreIdRules: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(RuleListSchema),
  postV2UserAnalyticsStoreIdRules: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  getV2UserAnalyticsStoreIdRulesExecutions: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(RuleExecutionReportingsSchema),
  postV2UserAnalyticsStoreIdRulesRun: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserAnalyticsStoreIdRulesRuleId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(RuleSchema),
  deleteV2UserAnalyticsStoreIdRulesRuleId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  patchV2UserAnalyticsStoreIdRulesRuleId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  postV2UserAnalyticsStoreIdRulesRuleIdDisable: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserAnalyticsStoreIdRulesRuleIdEnable: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserAnalyticsStoreIdRulesRuleIdMovedown: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserAnalyticsStoreIdRulesRuleIdMoveup: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserAnalyticsStoreIdRulesRuleIdRun: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserAnalyticsStoreIdTrackingClicks: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(TrackedClicksSchema),
  getV2UserAnalyticsStoreIdTrackingExternalorders: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(TrackedExternalOrdersSchema),
  getV2UserAnalyticsStoreIdTrackingOrders: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(TrackedOrdersSchema),
  getV2UserAnalyticsStoreIdTrackingStatus: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(StoreTrackingStatusSchema),
  getV2UserCatalogs: oc
    .route({
      method: 'GET',
      path: '/v2/user/catalogs/',
      tags: ['Catalogs - Global'],
      summary: 'Get the index of the catalog API',
      description:
        'The operation will give you all the operations you will be able to do and all the LOV used in this API.',
    })
    .output(CatalogIndexSchema),
  getV2UserCatalogsBeezupColumns: oc
    .route({
      method: 'GET',
      path: '/v2/user/catalogs/beezupColumns',
      tags: ['Catalogs - Global'],
      summary: 'Get the BeezUP columns',
      description:
        'Get the BeezUP columns, this columns are used for mapping during the manual catalog importation process.',
      successDescription: 'The catalog API index',
    })
    .output(v.array(BeezUPColumnConfigurationSchema)),
  getV2UserCatalogsImportations: oc
    .route({
      method: 'GET',
      path: '/v2/user/catalogs/importations',
      tags: ['Catalogs - Importation Process'],
      summary: 'Get the latest catalog importation reporting for all your stores',
      successDescription: 'The last importation reportings',
    })
    .output(ImportationsPerStoreResponseSchema),
  getV2UserCatalogsStoreId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(CatalogStoreIndexSchema),
  getV2UserCatalogsStoreIdAutoImport: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(AutoImportConfigurationSchema),
  deleteV2UserCatalogsStoreIdAutoImport: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdAutoImportActivate: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdAutoImportPause: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdAutoImportResume: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdAutoImportSchedulingInterval: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  postV2UserCatalogsStoreIdAutoImportSchedulingSchedules: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  postV2UserCatalogsStoreIdAutoImportStart: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(LinksImportationGetImportationMonitoringLinkSchema),
  getV2UserCatalogsStoreIdCatalogColumns: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(CatalogColumnListSchema),
  postV2UserCatalogsStoreIdCatalogColumnsColumnIdRename: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userColumName: UserColumNameSchema,
      }),
    ),
  getV2UserCatalogsStoreIdCategories: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(CategoryListSchema),
  getV2UserCatalogsStoreIdCustomColumns: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(CustomColumnListSchema),
  postV2UserCatalogsStoreIdCustomColumnsComputeExpression: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        encryptedExpression: EncryptedExpressionSchema,
        productValues: ProductValuesSchema,
      }),
    )
    .output(v.string()),
  putV2UserCatalogsStoreIdCustomColumnsColumnId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        displayGroupName: DisplayGroupNameSchema,
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
        userColumnName: UserColumNameSchema,
      }),
    ),
  deleteV2UserCatalogsStoreIdCustomColumnsColumnId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(v.string(), v.metadata({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] })),
    ),
  putV2UserCatalogsStoreIdCustomColumnsColumnIdExpression: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
      }),
    ),
  postV2UserCatalogsStoreIdCustomColumnsColumnIdRename: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userColumName: UserColumNameSchema,
      }),
    ),
  getV2UserCatalogsStoreIdImportations: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ImportationsResponseSchema),
  postV2UserCatalogsStoreIdImportationsStart: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        duplicateProductSkuConfiguration: v.optional(DuplicateProductValueConfigurationSchema),
        input: InputConfigurationSchema,
      }),
    )
    .output(LinksImportationGetImportationMonitoringLinkSchema),
  getV2UserCatalogsStoreIdImportationsExecutionId: oc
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
      }),
    )
    .output(ImportationMonitoringSchema),
  postV2UserCatalogsStoreIdImportationsExecutionIdCancel: oc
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
      }),
    ),
  getV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumns: oc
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
      }),
    )
    .output(DetectedCatalogColumnListSchema),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnId: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        catalogColumn: CatalogColumnSchema,
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdIgnore: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdMap: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdReattend: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCatalogColumnsColumnIdUnmap: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommit: oc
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
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCommitColumns: oc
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
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdConfigureRemainingCatalogColumns: oc
    .route({
      method: 'POST',
      path: '/v2/user/catalogs/{storeId}/importations/{executionId}/configureRemainingCatalogColumns',
      tags: ['Catalogs - Importation Process'],
      summary: 'Configure remaining catalog columns',
      description:
        'This operation should be used after you have mapped the required BeezUP Columns',
      successStatus: 204,
      successDescription:
        'Remaining catalog columns have been configured. This operation has no impact on the current catalog until you commit the catalog importation.',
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
      }),
    ),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumns: oc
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
      }),
    )
    .output(ImportationCustomColumnListSchema),
  putV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        encryptedBlocklyExpression: EncryptedBlocklyExpressionSchema,
        encryptedExpression: EncryptedExpressionSchema,
        userColumName: UserColumNameSchema,
      }),
    ),
  deleteV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnId: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdExpression: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(v.string(), v.metadata({ examples: ['zlkzjkzjlzlknzklnzlknaklnaklanlknaklan'] })),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdMap: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        beezUPColumnName: BeezUPCommonBeezUPColumnNameSchema,
      }),
    ),
  postV2UserCatalogsStoreIdImportationsExecutionIdCustomColumnsColumnIdUnmap: oc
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
        columnId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndex: oc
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
      }),
    )
    .output(ProductSampleSchema),
  getV2UserCatalogsStoreIdImportationsExecutionIdProductSamplesProductSampleIndexCustomColumnsColumnId:
    oc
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
      .output(v.pipe(v.string(), v.metadata({ examples: ['A value computed from a expression'] }))),
  postV2UserCatalogsStoreIdImportationsExecutionIdProductsList: oc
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
        ean: v.optional(v.pipe(v.string(), v.description('Filter by EAN (equals)'))),
        errorCodes: v.optional(GetImportationProductsReportRequestErrorCodesSchema),
        mpn: v.optional(v.pipe(v.string(), v.description('Filter by MPN (equals)'))),
        pageNumber: BeezUPCommonPageNumberSchema,
        pageSize: BeezUPCommonPageSizeSchema,
        sku: v.optional(v.pipe(v.string(), v.description('Filter by Sku (equals)'))),
        title: v.optional(v.pipe(v.string(), v.description('Filter by Title (StartsWith)'))),
      }),
    )
    .output(GetImportationProductsReportResponseSchema),
  getV2UserCatalogsStoreIdImportationsExecutionIdReport: oc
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
      }),
    )
    .output(GetImportationReportResponseSchema),
  getV2UserCatalogsStoreIdImportationsExecutionIdTechnicalProgression: oc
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
      }),
    )
    .output(ImportationTechnicalProgressionSchema),
  getV2UserCatalogsStoreIdInputConfiguration: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(LastManualImportInputConfigurationSchema),
  getV2UserCatalogsStoreIdProducts: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        sku: v.string(),
      }),
    )
    .output(ProductSchema),
  postV2UserCatalogsStoreIdProductsList: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(ProductListSchema),
  getV2UserCatalogsStoreIdProductsRandom: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(RandomProductListSchema),
  getV2UserCatalogsStoreIdProductsProductId: oc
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
      }),
    )
    .output(ProductSchema),
  getV2UserChannelCatalogs: oc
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
    .output(ChannelCatalogListSchema),
  postV2UserChannelCatalogs: oc
    .route({
      method: 'POST',
      path: '/v2/user/channelCatalogs/',
      tags: ['Channel Catalogs - Global'],
      summary: 'Add a new channel catalog',
      successStatus: 201,
      successDescription: 'When the channel has been successfully added for this store',
    })
    .input(AddChannelCatalogRequestSchema)
    .output(LinksGetChannelCatalogLinkSchema),
  getV2UserChannelCatalogsFilterOperators: oc
    .route({
      method: 'GET',
      path: '/v2/user/channelCatalogs/filterOperators',
      tags: ['Channel Catalogs - Global'],
      summary: 'Get channel catalog filter operators',
      successDescription: 'Channel catalog  filter operator list',
    })
    .output(v.array(FilterOperatorSchema)),
  postV2UserChannelCatalogsProducts: oc
    .route({
      method: 'POST',
      path: '/v2/user/channelCatalogs/products',
      tags: ['Channel Catalogs - Products'],
      summary: 'Get channel catalog products related to these channel catalogs',
      successDescription: 'The channel catalog product by channel catalog',
    })
    .input(ChannelCatalogProductByChannelCatalogRequestSchema)
    .output(ChannelCatalogProductByChannelCatalogResponseSchema),
  getV2UserChannelCatalogsChannelCatalogId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelCatalogSchema),
  deleteV2UserChannelCatalogsChannelCatalogId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserChannelCatalogsChannelCatalogIdCategories: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelCatalogCategoryConfigurationListSchema),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesConfigure: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesDisableMapping: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserChannelCatalogsChannelCatalogIdCategoriesReenableMapping: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  putV2UserChannelCatalogsChannelCatalogIdColumnMappings: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserChannelCatalogsChannelCatalogIdDisable: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  postV2UserChannelCatalogsChannelCatalogIdEnable: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserChannelCatalogsChannelCatalogIdExclusionFilters: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ExclusionFiltersResponseSchema),
  putV2UserChannelCatalogsChannelCatalogIdExclusionFilters: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserChannelCatalogsChannelCatalogIdExportationsCache: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelCatalogExportCacheInfoResponseSchema),
  postV2UserChannelCatalogsChannelCatalogIdExportationsCacheClear: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserChannelCatalogsChannelCatalogIdExportationsHistory: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(ChannelCatalogExportationHistorySchema),
  postV2UserChannelCatalogsChannelCatalogIdProducts: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(ChannelCatalogProductInfoListSchema),
  getV2UserChannelCatalogsChannelCatalogIdProductsCounters: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelCatalogProductsCountersSchema),
  postV2UserChannelCatalogsChannelCatalogIdProductsExport: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    .output(BeezUPCommonLink3Schema),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductId: oc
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
      }),
    )
    .output(ChannelCatalogProductInfoSchema),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdDisable: oc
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
      }),
    ),
  putV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverrides: oc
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
      }),
    ),
  getV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: oc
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
      }),
    ),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesCopy: oc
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
      }),
    ),
  deleteV2UserChannelCatalogsChannelCatalogIdProductsProductIdOverridesChannelColumnId: oc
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
    ),
  postV2UserChannelCatalogsChannelCatalogIdProductsProductIdReenable: oc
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
      }),
    ),
  putV2UserChannelCatalogsChannelCatalogIdSettingsCost: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  putV2UserChannelCatalogsChannelCatalogIdSettingsGeneral: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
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
    ),
  getV2UserChannels: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(ChannelHeaderSchema)),
  getV2UserChannelsChannelId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelInfoSchema),
  getV2UserChannelsChannelIdCategories: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelRootCategorySchema),
  postV2UserChannelsChannelIdColumns: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(ChannelColumnSchema)),
  getV2UserCustomer: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/',
      tags: ['Customer - Global'],
      summary: 'The index of all operations and LOV',
    })
    .output(CustomerIndexSchema),
  getV2UserCustomerAccount: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/account',
      tags: ['Customer - Account'],
      summary: 'Get user account information',
      successDescription: 'User account information',
    })
    .output(AccountInfoSchema),
  postV2UserCustomerAccountActivate: oc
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
    ),
  postV2UserCustomerAccountChangeEmail: oc
    .route({
      method: 'POST',
      path: '/v2/user/customer/account/changeEmail',
      tags: ['Customer - Account'],
      summary: 'Change user email',
      successStatus: 204,
      successDescription: 'Email updated',
    })
    .input(ChangeEmailRequestSchema),
  postV2UserCustomerAccountChangePassword: oc
    .route({
      method: 'POST',
      path: '/v2/user/customer/account/changePassword',
      tags: ['Customer - Account'],
      summary: 'Change user password',
      successStatus: 204,
      successDescription: 'Password updated',
    })
    .input(ChangePasswordRequestSchema),
  putV2UserCustomerAccountCompanyInfo: oc
    .route({
      method: 'PUT',
      path: '/v2/user/customer/account/companyInfo',
      tags: ['Customer - Account'],
      summary: 'Change company information',
      successStatus: 204,
      successDescription: 'Company information saved',
    })
    .input(CompanyInfoSchema),
  getV2UserCustomerAccountCreditCardInfo: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/account/creditCardInfo',
      tags: ['Customer - Account'],
      summary: 'Get credit card information',
      successDescription: 'User credit card information',
    })
    .output(CreditCardInfoResponseSchema),
  putV2UserCustomerAccountCreditCardInfo: oc
    .route({
      method: 'PUT',
      path: '/v2/user/customer/account/creditCardInfo',
      tags: ['Customer - Account'],
      summary: 'Save user credit card info',
      successStatus: 202,
      successDescription:
        'The credit card information has been accepted for processing, the authorization will be processed shortly.',
    })
    .input(CreditCardInfoSchema),
  putV2UserCustomerAccountPersonalInfo: oc
    .route({
      method: 'PUT',
      path: '/v2/user/customer/account/personalInfo',
      tags: ['Customer - Account'],
      summary: 'Save user personal information',
      successStatus: 204,
      successDescription: 'User account information updated',
    })
    .input(PersonalInfoSchema),
  getV2UserCustomerAccountProfilePictureInfo: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/account/profilePictureInfo',
      tags: ['Customer - Account'],
      summary: 'Get profile picture information',
      successDescription: 'Profile picture information',
    })
    .output(ProfilePictureInfoResponseSchema),
  putV2UserCustomerAccountProfilePictureInfo: oc
    .route({
      method: 'PUT',
      path: '/v2/user/customer/account/profilePictureInfo',
      tags: ['Customer - Account'],
      summary: 'Change user picture information',
      successStatus: 204,
      successDescription: 'User profile picture information saved.',
    })
    .input(ProfilePictureInfoSchema),
  postV2UserCustomerAccountResendEmailActivation: oc.route({
    method: 'POST',
    path: '/v2/user/customer/account/resendEmailActivation',
    tags: ['Customer - Account'],
    summary: 'Resend email activation',
    successStatus: 204,
    successDescription: 'Email activation resent',
  }),
  getV2UserCustomerBillingPeriods: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/billingPeriods',
      tags: ['Customer - Contracts'],
      summary: 'Get billing periods conditions',
      successDescription: 'Get the billing periods conditions',
    })
    .output(BillingPeriodListSchema),
  getV2UserCustomerContracts: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/contracts',
      tags: ['Customer - Contracts'],
      summary: 'Get contract list',
      successDescription: 'Contract list',
    })
    .output(ContractsSchema),
  postV2UserCustomerContracts: oc
    .route({
      method: 'POST',
      path: '/v2/user/customer/contracts',
      tags: ['Customer - Contracts'],
      summary: 'Create a new contract',
      description:
        'Now you are ready to create your contract. Before that, please ensure that you check the offer with the same request parameterts. /offers\n',
      successDescription:
        'New contract has been created. Some warnings can be present in response.',
    })
    .input(CreateContractSchema)
    .output(CreateContractResponseSchema),
  postV2UserCustomerContractsCurrentDisableAutoRenewal: oc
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
    .input(TerminateContractSchema),
  postV2UserCustomerContractsCurrentReenableAutoRenewal: oc.route({
    method: 'POST',
    path: '/v2/user/customer/contracts/current/reenableAutoRenewal',
    tags: ['Customer - Contracts'],
    summary: 'Reactivate your terminated contract.',
    description: 'By calling this operation you can re-enable the auto renewal.',
    successStatus: 204,
    successDescription: 'Your current contract has been resumed',
  }),
  deleteV2UserCustomerContractsNext: oc.route({
    method: 'DELETE',
    path: '/v2/user/customer/contracts/next',
    tags: ['Customer - Contracts'],
    summary: 'Delete your next contract',
    successStatus: 204,
    successDescription: 'Next contract has been deleted',
  }),
  getV2UserCustomerFriendsUserId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(UserFriendInfoSchema),
  getV2UserCustomerInvoices: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/invoices',
      tags: ['Customer - Invoices'],
      summary: 'Get all your invoices',
      successDescription: 'Get all invoices of a customer',
    })
    .output(InvoiceListSchema),
  getV2UserCustomerOffers: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/offers',
      tags: ['Customer - Contracts'],
      summary: 'Get all standard offers',
      successDescription: 'Get all standard offers',
    })
    .output(StandardOffersSchema),
  postV2UserCustomerOffers: oc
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
    .output(OfferSchema),
  postV2UserCustomerSecurityLogout: oc.route({
    method: 'POST',
    path: '/v2/user/customer/security/logout',
    tags: ['Customer - Security'],
    summary: 'Log out the current user from go2',
    description: 'Log out the current user from go2',
    successStatus: 204,
    successDescription: 'User logout',
  }),
  getV2UserCustomerStores: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/stores',
      tags: ['Customer - Stores'],
      summary: 'Get store list',
      successDescription: 'Store list',
    })
    .output(StoreListSchema),
  postV2UserCustomerStores: oc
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
    .output(LinksGetStoreLinkSchema),
  getV2UserCustomerStoresStoreId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(StoreSchema),
  deleteV2UserCustomerStoresStoreId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  patchV2UserCustomerStoresStoreId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        name: StoreNameSchema,
        sectors: StoreSectorsSchema,
        url: StoreUrlSchema,
      }),
    ),
  getV2UserCustomerStoresStoreIdAlerts: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(StoreAlertsSchema),
  postV2UserCustomerStoresStoreIdAlerts: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserCustomerStoresStoreIdRights: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.array(FunctionalityRightInfoSchema)),
  getV2UserCustomerStoresStoreIdShares: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(StoreSharesSchema),
  postV2UserCustomerStoresStoreIdShares: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  deleteV2UserCustomerStoresStoreIdSharesUserId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserCustomerZendeskToken: oc
    .route({
      method: 'GET',
      path: '/v2/user/customer/zendeskToken',
      tags: ['Customer - Security'],
      summary: 'Zendesk token',
      description:
        'Zendesk token - Generates a JWT token to access BeezUP restricted Help Center in SSO as described here: https://support.zendesk.com/hc/en-us/articles/222874768-Using-restricted-Help-Center-content-with-the-Web-Widget',
      successDescription: 'A JWT token to connect the Zendesk Web Widget',
    })
    .output(ZendeskTokenSchema),
  getV2UserLegacyTrackingChannelCatalogs: oc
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
    .output(LegacyTrackingChannelCatalogListSchema),
  getV2UserLegacyTrackingChannelCatalogsChannelCatalogId: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(LegacyTrackingChannelCatalogSchema),
  postV2UserLegacyTrackingChannelCatalogsChannelCatalogIdMigrate: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
  getV2UserLov: oc
    .route({
      method: 'GET',
      path: '/v2/user/lov/',
      tags: ['User - List of Values - LOV'],
      summary: 'Get all list names',
      successDescription: 'Get the list names',
    })
    .output(UserLovIndexSchema),
  getV2UserLovListName: oc
    .route({
      method: 'GET',
      path: '/v2/user/lov/{listName}',
      tags: ['User - List of Values - LOV'],
      summary: 'Get the list of values related to this list name',
      successDescription: 'The list of values',
    })
    .input(v.object({ listName: v.string() }))
    .output(UserListOfValuesResponseSchema),
  getV2UserMarketplacesChannelcatalogs: oc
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
    .output(MarketplaceChannelCatalogListSchema),
  getV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdHistory: oc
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
    .output(AccountPublicationsSchema),
  postV2UserMarketplacesChannelcatalogsPublicationsMarketplaceTechnicalCodeAccountIdPublish: oc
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
    ),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdProperties: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        redirectionPageUrl: v.pipe(v.string(), v.url()),
      }),
    )
    .output(ChannelCatalogMarketplacePropertiesSchema),
  getV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(ChannelCatalogMarketplaceSettingsSchema),
  postV2UserMarketplacesChannelcatalogsChannelCatalogIdSettings: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        settings: ChannelCatalogMarketplaceSettingArraySchema,
      }),
    ),
  getV2UserMarketplacesOrders: oc
    .route({
      method: 'GET',
      path: '/v2/user/marketplaces/orders/',
      tags: ['Marketplaces - Orders - Global'],
      summary: '[DEPRECATED] Get all actions you can do on the order API',
      deprecated: true,
      successDescription: 'Order index',
    })
    .output(OrderIndexSchema),
  getV2UserMarketplacesOrdersAutomaticTransitions: oc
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
    .output(AutomaticTransitionInfoListSchema),
  postV2UserMarketplacesOrdersAutomaticTransitions: oc
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/automaticTransitions',
      tags: ['Marketplaces - Orders - AutoTransitions'],
      summary: 'Configure new or existing automatic Order status transition',
      successStatus: 204,
      successDescription:
        'Successfully confirugred new or existing automatic Order status transition',
    })
    .input(ConfigureAutomaticTransitionRequestSchema),
  postV2UserMarketplacesOrdersBatchesChangeOrdersChangeOrderType: oc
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
    .output(BatchOrderOperationResponseSchema),
  postV2UserMarketplacesOrdersBatchesClearMerchantOrderInfos: oc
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
    .output(BatchOrderOperationResponseSchema),
  postV2UserMarketplacesOrdersBatchesSetMerchantOrderInfos: oc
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
    .output(BatchOrderOperationResponseSchema),
  getV2UserMarketplacesOrdersExportations: oc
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
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(OrderExportationsSchema),
  postV2UserMarketplacesOrdersExportations: oc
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
    .input(ExportOrderListRequestSchema),
  postV2UserMarketplacesOrdersHarvest: oc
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
    ),
  postV2UserMarketplacesOrdersInvoicesGenerate: oc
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
    .output(GenerateBatchOrderInvoiceResponseSchema),
  postV2UserMarketplacesOrdersInvoicesGetPdfInvoice: oc
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
      tags: ['OM Invoice - API - Generation'],
      summary: 'Returns the PDF version of the invoice',
      successDescription: 'The PDF version of the HTML invoice URL in the request',
    })
    .input(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema),
  getV2UserMarketplacesOrdersInvoicesSettingsDesign: oc
    .route({
      method: 'GET',
      path: '/v2/user/marketplaces/orders/invoices/settings/design',
      tags: ['OM Invoice - API - Settings'],
      summary: 'Get Order Invoice design settings',
      successDescription: 'Design successfully retrieved',
    })
    .output(OrderInvoiceDesignSettingsSchema),
  putV2UserMarketplacesOrdersInvoicesSettingsDesign: oc
    .route({
      method: 'PUT',
      path: '/v2/user/marketplaces/orders/invoices/settings/design',
      tags: ['OM Invoice - API - Settings'],
      summary: 'Save Order Invoice design settings',
      successStatus: 204,
      successDescription: 'Design successfully saved',
    })
    .input(OrderInvoiceDesignSettingsSchema),
  postV2UserMarketplacesOrdersInvoicesSettingsDesignPreview: oc
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/invoices/settings/design/preview',
      tags: ['OM Invoice - API - Settings'],
      summary: 'View a preview an Order Invoice using custom design settings',
      successDescription: 'Design Preview successfully retrieved',
    })
    .input(OrderInvoiceDesignSettingsSchema)
    .output(GetOrderInvoiceDesignPreviewResponseSchema),
  getV2UserMarketplacesOrdersInvoicesSettingsGeneral: oc
    .route({
      method: 'GET',
      path: '/v2/user/marketplaces/orders/invoices/settings/general',
      tags: ['OM Invoice - API - Settings'],
      summary: 'Get Order Invoice general settings',
      successDescription: 'Settings successfully retrieved',
    })
    .output(GetOrderInvoiceGeneralSettingsResponseSchema),
  putV2UserMarketplacesOrdersInvoicesSettingsGeneral: oc
    .route({
      method: 'PUT',
      path: '/v2/user/marketplaces/orders/invoices/settings/general',
      tags: ['OM Invoice - API - Settings'],
      summary: 'Save Order Invoice general settings',
      successStatus: 204,
      successDescription: 'General Settings successfully saved',
    })
    .input(OrderInvoiceGeneralSettingsSchema),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDGenerate: oc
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
    ),
  postV2UserMarketplacesOrdersInvoicesMarketplaceTechnicalCodeAccountIdBeezUPOrderUUIDPreview: oc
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
    .output(PreviewOrderInvoiceResponseSchema),
  postV2UserMarketplacesOrdersListFull: oc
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
    .output(OrderListFullSchema),
  postV2UserMarketplacesOrdersListLight: oc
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
    .output(OrderListLightSchema),
  getV2UserMarketplacesOrdersStatus: oc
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
    .output(AccountSynchronizationListSchema),
  getV2UserMarketplacesOrdersSubscriptions: oc
    .route({
      method: 'GET',
      path: '/v2/user/marketplaces/orders/subscriptions/',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
      summary: 'Get the subscription list',
      successDescription: 'The subscription list',
    })
    .output(v.array(SubscriptionIndexSchema)),
  getV2UserMarketplacesOrdersSubscriptionsId: oc
    .route({
      method: 'GET',
      path: '/v2/user/marketplaces/orders/subscriptions/{id}',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
      summary: 'Get a subscription to the orders',
      successDescription: 'Subscription info',
    })
    .input(v.object({ id: v.string() }))
    .output(SubscriptionIndexSchema),
  postV2UserMarketplacesOrdersSubscriptionsId: oc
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
    ),
  deleteV2UserMarketplacesOrdersSubscriptionsId: oc
    .route({
      method: 'DELETE',
      path: '/v2/user/marketplaces/orders/subscriptions/{id}',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
      summary: 'Delete a subscription to the orders',
      successStatus: 202,
      successDescription: 'Subscription deletion accepted',
    })
    .input(v.object({ id: v.string() })),
  postV2UserMarketplacesOrdersSubscriptionsIdActivate: oc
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
    ),
  postV2UserMarketplacesOrdersSubscriptionsIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/v2/user/marketplaces/orders/subscriptions/{id}/deactivate',
      tags: ['Marketplaces - Orders - Subscriptions - Subscriptions'],
      summary: 'Deactivate a subscription to the orders',
      successStatus: 202,
      successDescription: 'Subscription deactivation accepted',
    })
    .input(v.object({ id: v.string() })),
  getV2UserMarketplacesOrdersSubscriptionsIdReporting: oc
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
    .output(v.array(SubscriptionPushReportingSchema)),
  postV2UserMarketplacesOrdersSubscriptionsIdRetry: oc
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
    .input(v.object({ id: v.string() })),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderId: oc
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
    .output(OrderSchema),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo:
    oc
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
      ),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: oc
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
    ),
  getV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: oc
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
    .output(OrderHistorySchema),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo: oc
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
    ),
  postV2UserMarketplacesOrdersMarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType: oc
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
    ),
}
