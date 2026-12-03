import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(CatalogSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_type: CatalogsTypeSchema,
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name associated to a catalog entity.'),
        ),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsAvailableFilterValues: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        feed_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        country: v.optional(CountrySchema),
        language: v.optional(CatalogsLocaleSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsAvailableFilterValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeeds: t.procedure
    .input(
      v.object({
        catalog_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsFeedSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeeds: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsFeedCreateRequestSchemaSchema,
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedId: t.procedure
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsFeedsFeedId: t.procedure
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsFeedsFeedId: t.procedure
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsFeedUpdateRequestSchemaSchema,
      }),
    )
    .output(CatalogsFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeedsFeedIdIngest: t.procedure
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedIngestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedIdProcessingResults: t.procedure
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsFeedProcessingResultSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItems: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        country: CountrySchema,
        filters: CatalogsItemsPostFiltersSchema,
        language: v.pipe(
          v.union([CatalogsLocaleSchema, LanguageSchema]),
          v.description('We recommend using the CatalogsLocale values.'),
        ),
      }),
    )
    .output(v.object({ items: v.array(ItemResponseSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItemsBatch: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsItemsBatchPostRequestSchema,
      }),
    )
    .output(CatalogsItemsBatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsItemsBatchBatchId: t.procedure
    .input(
      v.object({
        batch_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsItemsBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProcessingResultsProcessingResultIdItemIssues: t.procedure
    .input(
      v.object({
        processing_result_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        item_numbers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        item_validation_issue: v.optional(CatalogsItemValidationIssueSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsItemValidationIssuesSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroups: t.procedure
    .input(
      v.object({
        id: v.optional(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1), v.maxLength(1000)),
        ),
        feed_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        catalog_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsVerticalProductGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroups: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsProductGroupsCreateRequestSchemaSchema,
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroupsMultiple: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsProductGroupsCreateManyRequestSchemaSchema,
      }),
    )
    .output(v.array(CatalogsProductGroupsCreateManyResponse201ItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsMultiple: t.procedure
    .input(
      v.object({
        id: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1), v.maxLength(1000)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsProductGroupsUpdateRequestSchemaSchema,
      }),
    )
    .output(CatalogsVerticalProductGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProductCounts: t.procedure
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsProductGroupProductCountsVerticalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProducts: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        pin_metrics: v.optional(v.boolean(), false),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsProductSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductsGetByProductGroupFilters: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(v.boolean(), false),
        body: CatalogsListProductsByFilterRequestSchema,
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsProductSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        token: v.string(),
      }),
    )
    .output(CatalogsReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: CatalogsReportParametersSchema,
      }),
    )
    .output(CatalogsCreateReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReportsStats: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        parameters: CatalogsReportStatsParametersSchema,
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsReportStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeeds: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        type: v.optional(CatalogsSupplementalFeedTypeSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(v.array(CatalogsSupplementalFeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsSupplementalFeeds: t.procedure
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        feed: v.pipe(
          CatalogsSupplementalFeedVariantsSchema,
          v.description('Supplemental feed payload.'),
        ),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      v.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      v.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      v.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        feed: v.optional(
          v.pipe(
            CatalogsSupplementalFeedVariantsUpdateSchema,
            v.description('Supplemental feed payload.'),
          ),
        ),
      }),
    )
    .output(CatalogsSupplementalFeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogId: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_type: v.optional(CatalogsTypeSchema),
        country: v.optional(
          v.pipe(
            CountrySchema,
            v.description(
              'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            CatalogsLocaleSchema,
            v.description(
              'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-friendly name associated to a catalog entity.'),
          ),
        ),
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigs: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        rounding_rule: v.pipe(
          CatalogsAutoLocalizationRoundingRuleSchema,
          v.description('Price rounding rule to apply to converted prices.'),
          v.metadata({ examples: ['ENDS_IN_99'] }),
        ),
        source_feeds: v.pipe(
          v.pipe(v.array(CatalogsAutoLocalizationSourceFeedSchema), v.minLength(1)),
          v.description(
            'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
          ),
        ),
        target_country: v.pipe(
          CountrySchema,
          v.description(
            'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
          ),
          v.metadata({ examples: ['CA'] }),
        ),
        target_locales: v.pipe(
          v.pipe(v.array(CatalogsLocaleSchema), v.minLength(1)),
          v.description('Target locales to generate. Each must be allowed for `target_country`.'),
        ),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        rounding_rule: v.optional(
          v.pipe(
            CatalogsAutoLocalizationRoundingRuleSchema,
            v.description('Price rounding rule to apply to converted prices.'),
            v.metadata({ examples: ['ENDS_IN_99'] }),
          ),
        ),
        source_feeds: v.optional(
          v.pipe(
            v.pipe(v.array(CatalogsAutoLocalizationSourceFeedSchema), v.minLength(1)),
            v.description(
              'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
            ),
          ),
        ),
        target_locales: v.optional(
          v.pipe(
            v.pipe(v.array(CatalogsLocaleSchema), v.minLength(1)),
            v.description(
              'Desired full set of target locales (see model description for upsert semantics).',
            ),
          ),
        ),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        target_locales: v.optional(v.array(CatalogsLocaleSchema)),
        status: v.optional(CatalogsTranslationItemStatusSchema),
        merchant_item_id: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsTranslationItemSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview:
    t.procedure
      .input(
        v.object({
          catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
          auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
          ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
          scope: v.pipe(
            CatalogsTranslationApprovalScopeSchema,
            v.description('Selects which translations the review applies to.'),
          ),
          target_status: v.pipe(
            CatalogsTranslationReviewStatusSchema,
            v.description(
              'Desired review decision to apply to the selected translations (approve or reject only).',
            ),
            v.metadata({ examples: ['APPROVED'] }),
          ),
        }),
      )
      .output(CatalogsTranslationApprovalResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        country_to_locales: v.optional(
          v.pipe(
            v.pipe(v.array(CatalogsCountryLocaleEntrySchema), v.minLength(1)),
            v.description('Country -> locales entries supported by the catalog.'),
          ),
        ),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsBatch: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        operations: v.pipe(
          v.pipe(v.array(LocalInventoryOperationSchema), v.minLength(1), v.maxLength(1000)),
          v.description('Array of inventory operations. Up to 1000 items per request.'),
        ),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsQuery: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        item_filters: v.pipe(
          v.pipe(v.array(ItemIdStoreCodePairSchema), v.minLength(1), v.maxLength(1000)),
          v.description(
            'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
          ),
        ),
      }),
    )
    .output(LocalInventoryItemsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdLocalStores: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ids: v.optional(v.array(LocalStoreIdSchema)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(LocalStoreSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalStores: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: v.array(LocalStoreCreateSchema),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([
              LocalStoreSchema,
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d+$/)),
                  v.description('The ID of the local store.'),
                  v.metadata({ examples: ['1234567890'] }),
                ),
                exceptions: PinterestLibErrorSchema,
              }),
            ]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdLocalStores: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ids: v.array(LocalStoreIdSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('The ID of the local store.'),
            v.metadata({ examples: ['1234567890'] }),
          ),
          status: v.union([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogIdLocalStores: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        body: v.array(LocalStoreBatchUpdateSchema),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([
              LocalStoreSchema,
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d+$/)),
                  v.description('The ID of the local store.'),
                  v.metadata({ examples: ['1234567890'] }),
                ),
                exceptions: PinterestLibErrorSchema,
              }),
            ]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdSupplementalItemsBatchBatchId: t.procedure
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        batch_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
