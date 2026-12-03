import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          catalog_type: CatalogsTypeSchema,
          name: Schema.String.annotate({
            description: 'A human-friendly name associated to a catalog entity.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsAvailableFilterValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          feed_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
          country: Schema.optionalKey(CountrySchema),
          language: Schema.optionalKey(CatalogsLocaleSchema),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsAvailableFilterValuesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsFeedSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsFeedCreateRequestSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsFeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsFeedUpdateRequestSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsFeedsFeedIdIngest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsFeedIngestionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsFeedsFeedIdProcessingResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsFeedProcessingResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          country: CountrySchema,
          filters: CatalogsItemsPostFiltersSchema,
          language: Schema.Union([CatalogsLocaleSchema, LanguageSchema]).annotate({
            description: 'We recommend using the CatalogsLocale values.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ items: Schema.Array(ItemResponseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsItemsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsItemsBatchPostRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsItemsBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsItemsBatchBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: PinterestLibIntegerFormatTypeSchema,
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsItemsBatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProcessingResultsProcessingResultIdItemIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processing_result_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          item_numbers: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          item_validation_issue: Schema.optionalKey(CatalogsItemValidationIssueSchema),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsItemValidationIssuesSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(1000),
            ),
          ),
          feed_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
          catalog_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsVerticalProductGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsProductGroupsCreateRequestSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsVerticalProductGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductGroupsMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsProductGroupsCreateManyRequestSchemaSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CatalogsProductGroupsCreateManyResponse201ItemsSchema),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsMultiple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.Number.check(Schema.isInt())).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_group_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsVerticalProductGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_group_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsVerticalProductGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsProductGroupsProductGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_group_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsProductGroupsUpdateRequestSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsVerticalProductGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProductCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_group_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsProductGroupProductCountsVerticalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsProductGroupsProductGroupIdProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          product_group_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          pin_metrics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsProductSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsProductsGetByProductGroupFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          pin_metrics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: CatalogsListProductsByFilterRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsProductSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: CatalogsReportParametersSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsCreateReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsReportsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          parameters: CatalogsReportStatsParametersSchema,
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsReportStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          type: Schema.optionalKey(CatalogsSupplementalFeedTypeSchema),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CatalogsSupplementalFeedSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsSupplementalFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          feed: CatalogsSupplementalFeedVariantsSchema.annotate({
            description: 'Supplemental feed payload.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsSupplementalFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: PinterestLibIntegerFormatTypeSchema,
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsSupplementalFeedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: PinterestLibIntegerFormatTypeSchema,
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsSupplementalFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsSupplementalFeedsFeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_id: PinterestLibIntegerFormatTypeSchema,
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          feed: Schema.optionalKey(
            CatalogsSupplementalFeedVariantsUpdateSchema.annotate({
              description: 'Supplemental feed payload.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsSupplementalFeedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          catalog_type: Schema.optionalKey(CatalogsTypeSchema),
          country: Schema.optionalKey(
            CountrySchema.annotate({
              description:
                'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
            }),
          ),
          locale: Schema.optionalKey(
            CatalogsLocaleSchema.annotate({
              description:
                'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-friendly name associated to a catalog entity.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.annotate({
            description: 'Price rounding rule to apply to converted prices.',
            jsonSchemaExamples: ['ENDS_IN_99'],
          }),
          source_feeds: Schema.Array(CatalogsAutoLocalizationSourceFeedSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
            }),
          target_country: CountrySchema.annotate({
            description:
              'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
            jsonSchemaExamples: ['CA'],
          }),
          target_locales: Schema.Array(CatalogsLocaleSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'Target locales to generate. Each must be allowed for `target_country`.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsAutoLocalizationConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          auto_localization_config_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsAutoLocalizationConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          auto_localization_config_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          rounding_rule: Schema.optionalKey(
            CatalogsAutoLocalizationRoundingRuleSchema.annotate({
              description: 'Price rounding rule to apply to converted prices.',
              jsonSchemaExamples: ['ENDS_IN_99'],
            }),
          ),
          source_feeds: Schema.optionalKey(
            Schema.Array(CatalogsAutoLocalizationSourceFeedSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
              }),
          ),
          target_locales: Schema.optionalKey(
            Schema.Array(CatalogsLocaleSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Desired full set of target locales (see model description for upsert semantics).',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsAutoLocalizationConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          auto_localization_config_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          target_locales: Schema.optionalKey(Schema.Array(CatalogsLocaleSchema)),
          status: Schema.optionalKey(CatalogsTranslationItemStatusSchema),
          merchant_item_id: Schema.optionalKey(Schema.String),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CatalogsTranslationItemSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            catalog_id: Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 19, {
                expected: 'a string of at most 19 characters',
              }),
            ),
            auto_localization_config_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
            ad_account_id: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^\d+$/),
                Schema.makeFilter((input) => [...input].length <= 18, {
                  expected: 'a string of at most 18 characters',
                }),
              ),
            ),
            scope: CatalogsTranslationApprovalScopeSchema.annotate({
              description: 'Selects which translations the review applies to.',
            }),
            target_status: CatalogsTranslationReviewStatusSchema.annotate({
              description:
                'Desired review decision to apply to the selected translations (approve or reject only).',
              jsonSchemaExamples: ['APPROVED'],
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CatalogsTranslationApprovalResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsCountryLocaleMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          country_to_locales: Schema.optionalKey(
            Schema.Array(CatalogsCountryLocaleEntrySchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'Country -> locales entries supported by the catalog.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CatalogsCountryLocaleMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdCountryLocaleMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          operations: Schema.Array(LocalInventoryOperationSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
            .annotate({
              description: 'Array of inventory operations. Up to 1000 items per request.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SupplementalItemsBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalInventoryItemsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          item_filters: Schema.Array(ItemIdStoreCodePairSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
            .annotate({
              description:
                'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocalInventoryItemsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdLocalStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ids: Schema.optionalKey(Schema.Array(LocalStoreIdSchema)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(LocalStoreSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogIdLocalStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: Schema.Array(LocalStoreCreateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Union([
              LocalStoreSchema,
              Schema.Struct({
                id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                  description: 'The ID of the local store.',
                  jsonSchemaExamples: ['1234567890'],
                }),
                exceptions: PinterestLibErrorSchema,
              }),
            ]).annotate({
              description: 'Created/updated resource on success or error details on failure',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogIdLocalStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ids: Schema.Array(LocalStoreIdSchema),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description: 'The ID of the local store.',
              jsonSchemaExamples: ['1234567890'],
            }),
            status: Schema.Union([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCatalogsCatalogIdLocalStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          body: Schema.Array(LocalStoreBatchUpdateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Union([
              LocalStoreSchema,
              Schema.Struct({
                id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                  description: 'The ID of the local store.',
                  jsonSchemaExamples: ['1234567890'],
                }),
                exceptions: PinterestLibErrorSchema,
              }),
            ]).annotate({
              description: 'Created/updated resource on success or error details on failure',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogIdSupplementalItemsBatchBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 19, {
              expected: 'a string of at most 19 characters',
            }),
          ),
          batch_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SupplementalItemsBatchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
