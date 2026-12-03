import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogSchema,
  CatalogsAutoLocalizationConfigResponseSchema,
  CatalogsAutoLocalizationRoundingRuleSchema,
  CatalogsAutoLocalizationSourceFeedSchema,
  CatalogsAvailableFilterValuesSchema,
  CatalogsCountryLocaleEntrySchema,
  CatalogsCountryLocaleMappingSchema,
  CatalogsCreateReportResponseSchema,
  CatalogsFeedCreateRequestSchemaSchema,
  CatalogsFeedIngestionSchema,
  CatalogsFeedProcessingResultSchema,
  CatalogsFeedSchema,
  CatalogsFeedUpdateRequestSchemaSchema,
  CatalogsItemValidationIssueSchema,
  CatalogsItemValidationIssuesSchema,
  CatalogsItemsBatchPostRequestSchema,
  CatalogsItemsBatchSchema,
  CatalogsItemsPostFiltersSchema,
  CatalogsListProductsByFilterRequestSchema,
  CatalogsLocaleSchema,
  CatalogsProductGroupProductCountsVerticalSchema,
  CatalogsProductGroupsCreateManyRequestSchemaSchema,
  CatalogsProductGroupsCreateManyResponse201ItemsSchema,
  CatalogsProductGroupsCreateRequestSchemaSchema,
  CatalogsProductGroupsUpdateRequestSchemaSchema,
  CatalogsProductSchema,
  CatalogsReportParametersSchema,
  CatalogsReportSchema,
  CatalogsReportStatsParametersSchema,
  CatalogsReportStatsSchema,
  CatalogsSupplementalFeedSchema,
  CatalogsSupplementalFeedTypeSchema,
  CatalogsSupplementalFeedVariantsSchema,
  CatalogsSupplementalFeedVariantsUpdateSchema,
  CatalogsTranslationApprovalResponseSchema,
  CatalogsTranslationApprovalScopeSchema,
  CatalogsTranslationItemSchema,
  CatalogsTranslationItemStatusSchema,
  CatalogsTranslationReviewStatusSchema,
  CatalogsTypeSchema,
  CatalogsVerticalProductGroupSchema,
  CountrySchema,
  ItemIdStoreCodePairSchema,
  ItemResponseSchema,
  LanguageSchema,
  LocalInventoryItemsGetSchema,
  LocalInventoryOperationSchema,
  LocalStoreBatchUpdateSchema,
  LocalStoreCreateSchema,
  LocalStoreIdSchema,
  LocalStoreSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibStatus204Schema,
  SupplementalItemsBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(CatalogSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_type: CatalogsTypeSchema,
        name: z
          .string()
          .meta({ description: 'A human-friendly name associated to a catalog entity.' }),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsAvailableFilterValues: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        feed_id: z.string().regex(/^\d+$/).exactOptional(),
        country: CountrySchema.exactOptional(),
        language: CatalogsLocaleSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsAvailableFilterValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeeds: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsFeedSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeeds: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsFeedCreateRequestSchemaSchema,
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedId: t.procedure
    .input(
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsFeedsFeedId: t.procedure
    .input(
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsFeedsFeedId: t.procedure
    .input(
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsFeedUpdateRequestSchemaSchema,
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeedsFeedIdIngest: t.procedure
    .input(
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsFeedIngestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedIdProcessingResults: t.procedure
    .input(
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsFeedProcessingResultSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItems: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        country: CountrySchema,
        filters: CatalogsItemsPostFiltersSchema,
        language: z
          .union([CatalogsLocaleSchema, LanguageSchema])
          .meta({ description: 'We recommend using the CatalogsLocale values.' }),
      }),
    )
    .output(z.object({ items: z.array(ItemResponseSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItemsBatch: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsItemsBatchPostRequestSchema,
      }),
    )
    .output(CatalogsItemsBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsItemsBatchBatchId: t.procedure
    .input(
      z.object({
        batch_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsItemsBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProcessingResultsProcessingResultIdItemIssues: t.procedure
    .input(
      z.object({
        processing_result_id: z.string().regex(/^\d+$/),
        item_numbers: z.array(z.int()).exactOptional(),
        item_validation_issue: CatalogsItemValidationIssueSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsItemValidationIssuesSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroups: t.procedure
    .input(
      z.object({
        id: z.array(z.int()).min(1).max(1000).exactOptional(),
        feed_id: z.string().regex(/^\d+$/).exactOptional(),
        catalog_id: z.string().regex(/^\d+$/).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsVerticalProductGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroups: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsProductGroupsCreateRequestSchemaSchema,
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroupsMultiple: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsProductGroupsCreateManyRequestSchemaSchema,
      }),
    )
    .output(z.array(CatalogsProductGroupsCreateManyResponse201ItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsMultiple: t.procedure
    .input(
      z.object({
        id: z.array(z.int()).min(1).max(1000),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsProductGroupsUpdateRequestSchemaSchema,
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProductCounts: t.procedure
    .input(
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsProductGroupProductCountsVerticalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProducts: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        product_group_id: z.string().regex(/^\d+$/),
        pin_metrics: z.boolean().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsProductSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductsGetByProductGroupFilters: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.boolean().default(false).exactOptional(),
        body: CatalogsListProductsByFilterRequestSchema,
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsProductSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReports: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        token: z.string(),
      }),
    )
    .output(CatalogsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsReports: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: CatalogsReportParametersSchema,
      }),
    )
    .output(CatalogsCreateReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReportsStats: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        parameters: CatalogsReportStatsParametersSchema,
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsReportStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeeds: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        type: CatalogsSupplementalFeedTypeSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(z.array(CatalogsSupplementalFeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsSupplementalFeeds: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        feed: CatalogsSupplementalFeedVariantsSchema.meta({
          description: 'Supplemental feed payload.',
        }),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      z.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      z.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      z.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        feed: CatalogsSupplementalFeedVariantsUpdateSchema.meta({
          description: 'Supplemental feed payload.',
        }).exactOptional(),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogId: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_type: CatalogsTypeSchema.exactOptional(),
        country: CountrySchema.meta({
          description:
            'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
        }).exactOptional(),
        locale: CatalogsLocaleSchema.meta({
          description:
            'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'A human-friendly name associated to a catalog entity.' })
          .exactOptional(),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigs: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.meta({
          description: 'Price rounding rule to apply to converted prices.',
          examples: ['ENDS_IN_99'],
        }),
        source_feeds: z
          .array(CatalogsAutoLocalizationSourceFeedSchema)
          .min(1)
          .meta({
            description:
              'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
          }),
        target_country: CountrySchema.meta({
          description:
            'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
          examples: ['CA'],
        }),
        target_locales: z
          .array(CatalogsLocaleSchema)
          .min(1)
          .meta({
            description: 'Target locales to generate. Each must be allowed for `target_country`.',
          }),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.meta({
          description: 'Price rounding rule to apply to converted prices.',
          examples: ['ENDS_IN_99'],
        }).exactOptional(),
        source_feeds: z
          .array(CatalogsAutoLocalizationSourceFeedSchema)
          .min(1)
          .meta({
            description:
              'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
          })
          .exactOptional(),
        target_locales: z
          .array(CatalogsLocaleSchema)
          .min(1)
          .meta({
            description:
              'Desired full set of target locales (see model description for upsert semantics).',
          })
          .exactOptional(),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        target_locales: z.array(CatalogsLocaleSchema).exactOptional(),
        status: CatalogsTranslationItemStatusSchema.exactOptional(),
        merchant_item_id: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsTranslationItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview:
    t.procedure
      .input(
        z.object({
          catalog_id: z.string().regex(/^\d+$/).max(19),
          auto_localization_config_id: z.string().regex(/^\d+$/),
          ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
          scope: CatalogsTranslationApprovalScopeSchema.meta({
            description: 'Selects which translations the review applies to.',
          }),
          target_status: CatalogsTranslationReviewStatusSchema.meta({
            description:
              'Desired review decision to apply to the selected translations (approve or reject only).',
            examples: ['APPROVED'],
          }),
        }),
      )
      .output(CatalogsTranslationApprovalResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        country_to_locales: z
          .array(CatalogsCountryLocaleEntrySchema)
          .min(1)
          .meta({ description: 'Country -> locales entries supported by the catalog.' })
          .exactOptional(),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsBatch: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        operations: z
          .array(LocalInventoryOperationSchema)
          .min(1)
          .max(1000)
          .meta({ description: 'Array of inventory operations. Up to 1000 items per request.' }),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsQuery: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        item_filters: z
          .array(ItemIdStoreCodePairSchema)
          .min(1)
          .max(1000)
          .meta({
            description:
              'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
          }),
      }),
    )
    .output(LocalInventoryItemsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdLocalStores: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ids: z.array(LocalStoreIdSchema).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(LocalStoreSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalStores: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: z.array(LocalStoreCreateSchema),
      }),
    )
    .output(
      z.array(
        z.object({
          data: z
            .xor([
              LocalStoreSchema,
              z.object({
                id: z
                  .string()
                  .regex(/^\d+$/)
                  .meta({ description: 'The ID of the local store.', examples: ['1234567890'] }),
                exceptions: PinterestLibErrorSchema,
              }),
            ])
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdLocalStores: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ids: z.array(LocalStoreIdSchema),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .regex(/^\d+$/)
            .meta({ description: 'The ID of the local store.', examples: ['1234567890'] }),
          status: z.xor([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogIdLocalStores: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        body: z.array(LocalStoreBatchUpdateSchema),
      }),
    )
    .output(
      z.array(
        z.object({
          data: z
            .xor([
              LocalStoreSchema,
              z.object({
                id: z
                  .string()
                  .regex(/^\d+$/)
                  .meta({ description: 'The ID of the local store.', examples: ['1234567890'] }),
                exceptions: PinterestLibErrorSchema,
              }),
            ])
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdSupplementalItemsBatchBatchId: t.procedure
    .input(
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        batch_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
