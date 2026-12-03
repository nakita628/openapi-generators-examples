import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatalogs = os.getCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogs = os.postCatalogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsAvailableFilterValues = os.getCatalogsAvailableFilterValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsFeeds = os.getCatalogsFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsFeeds = os.postCatalogsFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsFeedsFeedId = os.getCatalogsFeedsFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCatalogsFeedsFeedId = os.deleteCatalogsFeedsFeedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCatalogsFeedsFeedId = os.patchCatalogsFeedsFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsFeedsFeedIdIngest = os.postCatalogsFeedsFeedIdIngest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsFeedsFeedIdProcessingResults =
  os.getCatalogsFeedsFeedIdProcessingResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsItems = os.postCatalogsItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsItemsBatch = os.postCatalogsItemsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsItemsBatchBatchId = os.getCatalogsItemsBatchBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsProcessingResultsProcessingResultIdItemIssues =
  os.getCatalogsProcessingResultsProcessingResultIdItemIssues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsProductGroups = os.getCatalogsProductGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsProductGroups = os.postCatalogsProductGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCatalogsProductGroupsMultiple = os.postCatalogsProductGroupsMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCatalogsProductGroupsMultiple = os.deleteCatalogsProductGroupsMultiple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsProductGroupsProductGroupId =
  os.getCatalogsProductGroupsProductGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCatalogsProductGroupsProductGroupId =
  os.deleteCatalogsProductGroupsProductGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCatalogsProductGroupsProductGroupId =
  os.patchCatalogsProductGroupsProductGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsProductGroupsProductGroupIdProductCounts =
  os.getCatalogsProductGroupsProductGroupIdProductCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsProductGroupsProductGroupIdProducts =
  os.getCatalogsProductGroupsProductGroupIdProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsProductsGetByProductGroupFilters =
  os.postCatalogsProductsGetByProductGroupFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsReports = os.getCatalogsReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsReports = os.postCatalogsReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsReportsStats = os.getCatalogsReportsStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsSupplementalFeeds = os.getCatalogsSupplementalFeeds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCatalogsSupplementalFeeds = os.postCatalogsSupplementalFeeds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsSupplementalFeedsFeedId = os.getCatalogsSupplementalFeedsFeedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCatalogsSupplementalFeedsFeedId =
  os.deleteCatalogsSupplementalFeedsFeedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCatalogsSupplementalFeedsFeedId = os.patchCatalogsSupplementalFeedsFeedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCatalogsCatalogId = os.patchCatalogsCatalogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsCatalogIdAutoLocalizationConfigs =
  os.postCatalogsCatalogIdAutoLocalizationConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId =
  os.getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId =
  os.putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations =
  os.getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview =
  os.postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getCatalogsCatalogIdCountryLocaleMapping =
  os.getCatalogsCatalogIdCountryLocaleMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCatalogsCatalogIdCountryLocaleMapping =
  os.putCatalogsCatalogIdCountryLocaleMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCatalogsCatalogIdCountryLocaleMapping =
  os.deleteCatalogsCatalogIdCountryLocaleMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsCatalogIdLocalInventoryItemsBatch =
  os.postCatalogsCatalogIdLocalInventoryItemsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCatalogsCatalogIdLocalInventoryItemsQuery =
  os.postCatalogsCatalogIdLocalInventoryItemsQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogsCatalogIdLocalStores = os.getCatalogsCatalogIdLocalStores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCatalogsCatalogIdLocalStores = os.postCatalogsCatalogIdLocalStores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCatalogsCatalogIdLocalStores = os.deleteCatalogsCatalogIdLocalStores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCatalogsCatalogIdLocalStores = os.patchCatalogsCatalogIdLocalStores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogsCatalogIdSupplementalItemsBatchBatchId =
  os.getCatalogsCatalogIdSupplementalItemsBatchBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
