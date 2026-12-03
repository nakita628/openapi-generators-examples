import { os } from '@orpc/server'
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
  CatalogsFeedIngestionSchema,
  CatalogsFeedProcessingResultSchema,
  CatalogsFeedSchema,
  CatalogsItemValidationIssueSchema,
  CatalogsItemValidationIssuesSchema,
  CatalogsItemsBatchSchema,
  CatalogsItemsPostFiltersSchema,
  CatalogsLocaleSchema,
  CatalogsProductGroupProductCountsVerticalSchema,
  CatalogsProductGroupsCreateManyResponse201ItemsSchema,
  CatalogsProductSchema,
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
  LocalStoreIdSchema,
  LocalStoreSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibStatus204Schema,
  SupplementalItemsBatchResponseSchema,
} from '../components'

export const getCatalogs = os
  .route({
    method: 'GET',
    path: '/catalogs',
    tags: ['catalogs'],
    summary: 'List catalogs',
    description:
      'Fetch catalogs owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(CatalogSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogs = os
  .route({
    method: 'POST',
    path: '/catalogs',
    tags: ['catalogs'],
    summary: 'Create catalog',
    description:
      'Create a new catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Product and Creative Assets catalog type is restricted to a specific group of users. If you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsAvailableFilterValues = os
  .route({
    method: 'GET',
    path: '/catalogs/available_filter_values',
    tags: ['catalogs'],
    summary: 'List available filter values',
    description:
      'Get the available filter attributes and values associated with a given feed or catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n- `country`, `language`, and `feed_id` are only used in retail catalogs.\n- Note: It is not guaranteed that all available filter values will be returned. Instead this endpoint will return values from a sample of up to 1000 items.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsFeeds = os
  .route({
    method: 'GET',
    path: '/catalogs/feeds',
    tags: ['catalog_feeds'],
    summary: 'List feeds',
    description:
      'Fetch feeds owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsFeedSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsFeeds = os
  .route({
    method: 'POST',
    path: '/catalogs/feeds',
    tags: ['catalog_feeds'],
    summary: 'Create feed',
    description:
      'Create a new feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nPlease, be aware that "default_country"\nand "default_locale" are not required in the spec for forward compatibility\nbut for now the API will not accept requests without those fields.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(CatalogsFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsFeedsFeedId = os
  .route({
    method: 'GET',
    path: '/catalogs/feeds/{feed_id}',
    tags: ['catalog_feeds'],
    summary: 'Get feed',
    description:
      'Get a single feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsFeedsFeedId = os
  .route({
    method: 'DELETE',
    path: '/catalogs/feeds/{feed_id}',
    tags: ['catalog_feeds'],
    summary: 'Delete feed',
    description:
      'Delete a feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCatalogsFeedsFeedId = os
  .route({
    method: 'PATCH',
    path: '/catalogs/feeds/{feed_id}',
    tags: ['catalog_feeds'],
    summary: 'Update feed',
    description:
      'Update a feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsFeedsFeedIdIngest = os
  .route({
    method: 'POST',
    path: '/catalogs/feeds/{feed_id}/ingest',
    tags: ['catalog_feeds'],
    summary: 'Ingest feed items',
    description:
      'Ingest items for a given feed owned by the "operation user_account".\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: This endpoint is restricted to a specific group of users. If you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsFeedIngestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsFeedsFeedIdProcessingResults = os
  .route({
    method: 'GET',
    path: '/catalogs/feeds/{feed_id}/processing_results',
    tags: ['catalog_feeds'],
    summary: 'List feed processing results',
    description:
      'Fetch a feed processing results owned by the "operation user_account". Please note that for now the bookmark parameter is not functional and only the first page will be available until it is implemented in some release in the near future.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsFeedProcessingResultSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsItems = os
  .route({
    method: 'POST',
    path: '/catalogs/items',
    tags: ['catalog_items'],
    summary: 'Get catalogs items (POST)',
    description:
      'Get the items of the catalog owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch)\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsItemsBatch = os
  .route({
    method: 'POST',
    path: '/catalogs/items/batch',
    tags: ['catalog_items'],
    summary: 'Operate on item batch',
    description:
      'This endpoint supports multiple operations on a set of one or more catalog items owned by the "operation user_account". [See detailed documentation here.](/docs/work-with-catalogs/modify-items-in-batch/)\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote:\n- Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.\n- The item UPSERT operation is restricted to users without a feed data source. If you plan to migrate item ingestion from feeds to the API, please reach out to your partner manager or via the Help Center to get assistance.\n- The `last_updated_time` attribute of an item can be used to determine the data written order. In other words, an item update with a larger `last_updated_time` will always override an item update with a smaller one.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(CatalogsItemsBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsItemsBatchBatchId = os
  .route({
    method: 'GET',
    path: '/catalogs/items/batch/{batch_id}',
    tags: ['catalog_items'],
    summary: 'Get item batch status',
    description:
      'Get a single catalogs items batch owned by the "operating user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch)\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      batch_id: PinterestLibIntegerFormatTypeSchema,
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsItemsBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsProcessingResultsProcessingResultIdItemIssues = os
  .route({
    method: 'GET',
    path: '/catalogs/processing_results/{processing_result_id}/item_issues',
    tags: ['catalog_feeds'],
    summary: 'List item issues',
    description:
      'List item validation issues for a given feed processing result owned by the "operation user_account". Up to 20 random samples of affected items are returned for each error and warning code. Please note that for now query parameters \'item_numbers\' and \'item_validation_issue\' cannot be used simultaneously until it is implemented in some release in the future.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: To get a list of all affected items instead of sampled issues, please refer to [Build catalogs report](/docs/api/v5/#operation/reports/create) and [Get catalogs report](/docs/api/v5/#operation/reports/get) endpoints. Moreover, they support multiple types of catalogs.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      processing_result_id: z.string().regex(/^\d+$/),
      item_numbers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      item_validation_issue: CatalogsItemValidationIssueSchema.exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsItemValidationIssuesSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsProductGroups = os
  .route({
    method: 'GET',
    path: '/catalogs/product_groups',
    tags: ['catalog_product_groups'],
    summary: 'List product groups',
    description:
      'Get a list of product groups for a given Catalogs Feed Id owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              )
              .min(1)
              .max(1000),
          ),
        )
        .exactOptional(),
      feed_id: z.string().regex(/^\d+$/).exactOptional(),
      catalog_id: z.string().regex(/^\d+$/).exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsVerticalProductGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsProductGroups = os
  .route({
    method: 'POST',
    path: '/catalogs/product_groups',
    tags: ['catalog_product_groups'],
    summary: 'Create product group',
    description:
      'Create product group to use in Catalogs owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n"Catalog-based product groups" can include items from all data sources (feeds and API) and are available to both non-retail catalogs with any data sources and retail catalogs with API-created items. If your catalog only contains retail items created via feeds, you should use the "retail feed-based" option.\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(CatalogsVerticalProductGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsProductGroupsMultiple = os
  .route({
    method: 'POST',
    path: '/catalogs/product_groups/multiple',
    tags: ['catalog_product_groups'],
    summary: 'Create product groups',
    description:
      'Create product group to use in Catalogs owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(z.array(CatalogsProductGroupsCreateManyResponse201ItemsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsProductGroupsMultiple = os
  .route({
    method: 'DELETE',
    path: '/catalogs/product_groups/multiple',
    tags: ['catalog_product_groups'],
    summary: 'Delete product groups',
    description:
      'Delete product groups owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successStatus: 204,
    successDescription: 'Resource deleted successfully.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            )
            .min(1)
            .max(1000),
        ),
      ),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsProductGroupsProductGroupId = os
  .route({
    method: 'GET',
    path: '/catalogs/product_groups/{product_group_id}',
    tags: ['catalog_product_groups'],
    summary: 'Get product group',
    description:
      'Get a single product group for a given Catalogs Product Group Id owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      product_group_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsVerticalProductGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsProductGroupsProductGroupId = os
  .route({
    method: 'DELETE',
    path: '/catalogs/product_groups/{product_group_id}',
    tags: ['catalog_product_groups'],
    summary: 'Delete product group',
    description:
      'Delete a product group owned by the "operation user_account" from being in use in Catalogs.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      product_group_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsVerticalProductGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCatalogsProductGroupsProductGroupId = os
  .route({
    method: 'PATCH',
    path: '/catalogs/product_groups/{product_group_id}',
    tags: ['catalog_product_groups'],
    summary: 'Update single product group',
    description:
      'Update product group owned by the "operation user_account" to use in Catalogs.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n"Catalog-based product groups" can include items from all data sources (feeds and API) and are available to both non-retail catalogs with any data sources and retail catalogs with API-created items. If your catalog only contains retail items created via feeds, you should use the "retail feed-based" option.\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      product_group_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsVerticalProductGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsProductGroupsProductGroupIdProductCounts = os
  .route({
    method: 'GET',
    path: '/catalogs/product_groups/{product_group_id}/product_counts',
    tags: ['catalog_product_groups'],
    summary: 'Get product counts',
    description:
      'Get a product counts for a given Catalogs Product Group owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      product_group_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsProductGroupProductCountsVerticalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsProductGroupsProductGroupIdProducts = os
  .route({
    method: 'GET',
    path: '/catalogs/product_groups/{product_group_id}/products',
    tags: ['catalog_product_groups'],
    summary: 'List products by product group',
    description:
      'Get a list of product pins for a given Catalogs Product Group Id owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      product_group_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      pin_metrics: z.stringbool().default(false).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsProductSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsProductsGetByProductGroupFilters = os
  .route({
    method: 'POST',
    path: '/catalogs/products/get_by_product_group_filters',
    tags: ['catalog_product_groups'],
    summary: 'List products by filter',
    description:
      'List products Pins owned by the "operation user_account" that meet the criteria specified in the Catalogs Product Group Filter given in the request.\n- This endpoint has been implemented in POST to allow for complex filters. This specific POST endpoint is designed to be idempotent.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: This endpoint only supports RETAIL catalog at the moment.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      pin_metrics: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsProductSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsReports = os
  .route({
    method: 'GET',
    path: '/catalogs/reports',
    tags: ['catalog_reports'],
    summary: 'Get catalogs report',
    description:
      'This returns a URL to a report given a token returned from [Build catalogs report](/docs/api/v5/#operation/reports/create). You can use the URL to download the report.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      token: z.string(),
    }),
  )
  .output(CatalogsReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsReports = os
  .route({
    method: 'POST',
    path: '/catalogs/reports',
    tags: ['catalog_reports'],
    summary: 'Build catalogs report',
    description:
      'Async request to create a report of the catalog owned by the "operation user_account". This endpoint generates a report upon receiving the first approved request of the day. Any following requests with identical parameters will yield the same report even if data has changed.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: The All Items report is limited to 25 million items per catalog.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
  .output(CatalogsCreateReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsReportsStats = os
  .route({
    method: 'GET',
    path: '/catalogs/reports/stats',
    tags: ['catalog_reports'],
    summary: 'List report stats',
    description:
      'List aggregated numbers of issues for a catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      parameters: CatalogsReportStatsParametersSchema,
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsReportStatsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsSupplementalFeeds = os
  .route({
    method: 'GET',
    path: '/catalogs/supplemental_feeds',
    tags: ['catalog_feeds'],
    summary: 'List supplemental feeds',
    description:
      'List supplemental feeds for a RETAIL catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/),
      type: CatalogsSupplementalFeedTypeSchema.exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(z.array(CatalogsSupplementalFeedSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsSupplementalFeeds = os
  .route({
    method: 'POST',
    path: '/catalogs/supplemental_feeds',
    tags: ['catalog_feeds'],
    summary: 'Create supplemental feed',
    description:
      'Create a supplemental feed for a RETAIL catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      feed: CatalogsSupplementalFeedVariantsSchema.meta({
        description: 'Supplemental feed payload.',
      }),
    }),
  )
  .output(CatalogsSupplementalFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsSupplementalFeedsFeedId = os
  .route({
    method: 'GET',
    path: '/catalogs/supplemental_feeds/{feed_id}',
    tags: ['catalog_feeds'],
    summary: 'Get supplemental feed',
    description:
      'Get a single supplemental feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: PinterestLibIntegerFormatTypeSchema,
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsSupplementalFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsSupplementalFeedsFeedId = os
  .route({
    method: 'DELETE',
    path: '/catalogs/supplemental_feeds/{feed_id}',
    tags: ['catalog_feeds'],
    summary: 'Delete supplemental feed',
    description:
      'Delete a supplemental feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feed_id: PinterestLibIntegerFormatTypeSchema,
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsSupplementalFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCatalogsSupplementalFeedsFeedId = os
  .route({
    method: 'PATCH',
    path: '/catalogs/supplemental_feeds/{feed_id}',
    tags: ['catalog_feeds'],
    summary: 'Update supplemental feed',
    description:
      'Update a supplemental feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCatalogsCatalogId = os
  .route({
    method: 'PATCH',
    path: '/catalogs/{catalog_id}',
    tags: ['catalogs'],
    summary: 'Update catalog default country and locale',
    description:
      'Update default country and locale on an existing RETAIL catalog owned by the\n"operation user_account" for international (INTL) supplemental feeds (M2.1).\n\nBoth `country` and `locale` must be sent together; partial updates with only\none field are not supported. `catalog_type` must match the existing catalog\n(currently only `RETAIL` is supported for INTL localization).\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogIdAutoLocalizationConfigs = os
  .route({
    method: 'POST',
    path: '/catalogs/{catalog_id}/auto_localization_configs',
    tags: ['catalogs'],
    summary: 'Create auto-localization config',
    description:
      'Create an auto-localization config for a Pinterest international product\ncatalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nA config is scoped to a single `target_country`; only one config may\nexist per (catalog, target_country). The server materializes the full\n`source_feeds` x `target_locales` cross-product into locale rows and\nprovisions one generated GBC feed per row. The response returns the\nfully materialized config.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
    tags: ['catalogs'],
    summary: 'Get auto-localization config',
    description:
      'Get a single auto-localization config owned by the "operation\nuser_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nThe read shape is intentionally materialized and status-rich: it returns\nconfig metadata plus the fully materialized locale rows with their\ngenerated GBC feed linkage and derived review/active state. Returns 404\nwhen the config does not exist or does not belong to the catalog.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      auto_localization_config_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsAutoLocalizationConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId = os
  .route({
    method: 'PUT',
    path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
    tags: ['catalogs'],
    summary: 'Update auto-localization config',
    description:
      'Update an auto-localization config owned by the "operation\nuser_account". This is a full-state write (PUT semantics).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nLocales are upserted per (source_feed, locale): combinations newly\npresent create a locale row + generated GBC feed; combinations removed\nare soft-disabled (translations retained for cheap re-enable);\ncombinations unchanged are no-ops (reactivated if previously disabled).\n`target_country` is the config identity and cannot be changed here;\n`approval_status` is managed via the translations review endpoint.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations',
    tags: ['catalogs'],
    summary: 'List translations',
    description:
      'List translations produced for an auto-localization config owned by the\n"operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nEach entry contains the source content, translated content, and the\nFX-converted price for one item in one target locale. Use\n`target_locales`, `status`, and `merchant_item_id` to scope a review to a\nsubset, and the `bookmark` cursor for pagination. Returns 404 when the\nconfig does not exist or does not belong to the catalog.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      auto_localization_config_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      target_locales: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CatalogsLocaleSchema),
        )
        .exactOptional(),
      status: CatalogsTranslationItemStatusSchema.exactOptional(),
      merchant_item_id: z.string().exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CatalogsTranslationItemSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview =
  os
    .route({
      method: 'POST',
      path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations/review',
      tags: ['catalogs'],
      summary: 'Review translations',
      description:
        'Approve or reject translations for an auto-localization config owned by\nthe "operation user_account". This is a bulk operation scoped by target\nlocales, merchant item ids, and/or current status.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nApplies `target_status` to every translation matching `scope`. Approving a\nlocale recomputes its locale-level approval state and, when appropriate,\ntriggers the downstream GBC feed generation run. `scope.translation_ids`\nis reserved for a future per-translation flow and must be `null` today.\nThe config and requested locales must belong to the catalog, and the\nrequest is rejected if a translation job is in progress for an affected\nlocale.',
      successDescription: 'The request has succeeded.',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogIdCountryLocaleMapping = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalog_id}/country_locale_mapping',
    tags: ['catalogs'],
    summary: 'Get country/locale mapping',
    description:
      'Get the country/locale mapping for a Pinterest international product catalog\nowned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nReturns 404 when no mapping exists for the catalog.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(CatalogsCountryLocaleMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCatalogsCatalogIdCountryLocaleMapping = os
  .route({
    method: 'PUT',
    path: '/catalogs/{catalog_id}/country_locale_mapping',
    tags: ['catalogs'],
    summary: 'Replace country/locale mapping',
    description:
      'Replace the country/locale mapping for a Pinterest international product catalog\nowned by the "operation user_account". The supplied `country_to_locales` payload\nreplaces any existing mapping in full (PUT semantics).\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nEligibility:\n- The catalog must be a `RETAIL` / `PRODUCT` catalog.\n- The catalog must already have both a default `country` and `locale` set.\n- At most 5 locales per country are accepted.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsCatalogIdCountryLocaleMapping = os
  .route({
    method: 'DELETE',
    path: '/catalogs/{catalog_id}/country_locale_mapping',
    tags: ['catalogs'],
    summary: 'Delete country/locale mapping',
    description:
      'Delete (soft-clear) the country/locale mapping for a Pinterest international product\ncatalog owned by the "operation user_account". The mapping is cleared in place; the\nunderlying catalog and items are preserved.\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
    successStatus: 204,
    successDescription: 'Resource deleted successfully.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogIdLocalInventoryItemsBatch = os
  .route({
    method: 'POST',
    path: '/catalogs/{catalog_id}/local_inventory_items/batch',
    tags: ['catalog_supplemental'],
    summary: 'Operate on local inventory item batch',
    description:
      'Managing local inventory information in batches supporting CREATE, UPDATE, UPSERT, DELETE operations.\nUp to 1000 items per request to match catalogs/items.\n\n- Must provide both item_id and store_code to identify a local inventory item.\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogIdLocalInventoryItemsQuery = os
  .route({
    method: 'POST',
    path: '/catalogs/{catalog_id}/local_inventory_items/query',
    tags: ['catalog_supplemental'],
    summary: 'Get local inventory items (POST)',
    description:
      'Get local inventory items for a catalog owned by the "operation user_account".\n\n- Must provide an array of {item_id, store_code} pairs in item filters to identify local inventory items.\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogIdLocalStores = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalog_id}/local_stores',
    tags: ['catalog_supplemental'],
    summary: 'List local stores',
    description:
      'Fetch local stores for a catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n- Supports optional filtering by store codes.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocalStoreIdSchema),
          ),
        )
        .exactOptional(),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LocalStoreSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCatalogsCatalogIdLocalStores = os
  .route({
    method: 'POST',
    path: '/catalogs/{catalog_id}/local_stores',
    tags: ['catalog_supplemental'],
    summary: 'Create local stores',
    description:
      'Create a local store for a catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n- Supports optional filtering by store codes.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
          .meta({ description: 'Created/updated resource on success or error details on failure' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCatalogsCatalogIdLocalStores = os
  .route({
    method: 'DELETE',
    path: '/catalogs/{catalog_id}/local_stores',
    tags: ['catalog_supplemental'],
    summary: 'Delete local stores',
    description:
      '  Delete multiple local stores for a catalog owned by the "operation user_account".\n  - By default, the "operation user_account" is the token user_account.\n  - Supports optional filtering by store codes.\n\n  Optional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n  [Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LocalStoreIdSchema),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCatalogsCatalogIdLocalStores = os
  .route({
    method: 'PATCH',
    path: '/catalogs/{catalog_id}/local_stores',
    tags: ['catalog_supplemental'],
    summary: 'Update local stores',
    description:
      '  Update a local store for a catalog owned by the "operation user_account".\n  - By default, the "operation user_account" is the token user_account.\n  - Supports optional filtering by store codes.\n\n  Optional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n  [Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
          .meta({ description: 'Created/updated resource on success or error details on failure' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogsCatalogIdSupplementalItemsBatchBatchId = os
  .route({
    method: 'GET',
    path: '/catalogs/{catalog_id}/supplemental_items/batch/{batch_id}',
    tags: ['catalog_supplemental'],
    summary: 'Get supplemental items batch status',
    description:
      'Fetch the status and results of a supplemental items batch operation.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      catalog_id: z.string().regex(/^\d+$/).max(19),
      batch_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(SupplementalItemsBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
