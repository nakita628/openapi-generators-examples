import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV2Assets = os.getApiV2Assets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2AssetsAliases = os.getApiV2AssetsAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2AssetsAliasesAssetAliasId = os.getApiV2AssetsAliasesAssetAliasId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2AssetsEvents = os.getApiV2AssetsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2AssetsEvents = os.postApiV2AssetsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2AssetsAssetIdMaterialize = os.postApiV2AssetsAssetIdMaterialize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2AssetsAssetIdQueuedEvents = os.getApiV2AssetsAssetIdQueuedEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2AssetsAssetIdQueuedEvents = os.deleteApiV2AssetsAssetIdQueuedEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2AssetsAssetId = os.getApiV2AssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdAssetsQueuedEvents = os.getApiV2DagsDagIdAssetsQueuedEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2DagsDagIdAssetsQueuedEvents =
  os.deleteApiV2DagsDagIdAssetsQueuedEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdAssetsAssetIdQueuedEvents =
  os.getApiV2DagsDagIdAssetsAssetIdQueuedEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV2DagsDagIdAssetsAssetIdQueuedEvents =
  os.deleteApiV2DagsDagIdAssetsAssetIdQueuedEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Backfills = os.getApiV2Backfills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2Backfills = os.postApiV2Backfills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2BackfillsBackfillId = os.getApiV2BackfillsBackfillId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2BackfillsBackfillIdDagRuns = os.getApiV2BackfillsBackfillIdDagRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV2BackfillsBackfillIdPause = os.putApiV2BackfillsBackfillIdPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV2BackfillsBackfillIdUnpause = os.putApiV2BackfillsBackfillIdUnpause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV2BackfillsBackfillIdCancel = os.putApiV2BackfillsBackfillIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2BackfillsDryRun = os.postApiV2BackfillsDryRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ConnectionsConnectionId = os.getApiV2ConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2ConnectionsConnectionId = os.deleteApiV2ConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV2ConnectionsConnectionId = os.patchApiV2ConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2ConnectionsEnqueueTest = os.getApiV2ConnectionsEnqueueTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2ConnectionsEnqueueTest = os.postApiV2ConnectionsEnqueueTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2Connections = os.getApiV2Connections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2Connections = os.postApiV2Connections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2Connections = os.patchApiV2Connections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2ConnectionsTest = os.postApiV2ConnectionsTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2ConnectionsDefaults = os.postApiV2ConnectionsDefaults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagsDagIdDagRunsDagRunId = os.getApiV2DagsDagIdDagRunsDagRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2DagsDagIdDagRunsDagRunId = os.deleteApiV2DagsDagIdDagRunsDagRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV2DagsDagIdDagRunsDagRunId = os.patchApiV2DagsDagIdDagRunsDagRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagsDagIdDagRuns = os.getApiV2DagsDagIdDagRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2DagsDagIdDagRuns = os.postApiV2DagsDagIdDagRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV2DagsDagIdDagRuns = os.patchApiV2DagsDagIdDagRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents =
  os.getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2DagsDagIdDagRunsDagRunIdClear =
  os.postApiV2DagsDagIdDagRunsDagRunIdClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdWait = os.getApiV2DagsDagIdDagRunsDagRunIdWait.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2DagsDagIdDagRunsList = os.postApiV2DagsDagIdDagRunsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2DagsDagIdClearDagRuns = os.postApiV2DagsDagIdClearDagRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2DagsDagIdClearPartitions = os.postApiV2DagsDagIdClearPartitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagSourcesDagId = os.getApiV2DagSourcesDagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagBundles = os.getApiV2DagBundles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagBundlesBundleName = os.getApiV2DagBundlesBundleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagBundlesBundleNameFiles = os.getApiV2DagBundlesBundleNameFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagStats = os.getApiV2DagStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Config = os.getApiV2Config.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ConfigSectionSectionOptionOption =
  os.getApiV2ConfigSectionSectionOptionOption.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagWarnings = os.getApiV2DagWarnings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Dags = os.getApiV2Dags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2Dags = os.patchApiV2Dags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagId = os.getApiV2DagsDagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV2DagsDagId = os.deleteApiV2DagsDagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2DagsDagId = os.patchApiV2DagsDagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDetails = os.getApiV2DagsDagIdDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2DagsBulk = os.patchApiV2DagsBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2DagsDagIdFavorite = os.postApiV2DagsDagIdFavorite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV2DagsDagIdUnfavorite = os.postApiV2DagsDagIdUnfavorite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2EventLogsEventLogId = os.getApiV2EventLogsEventLogId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2EventLogs = os.getApiV2EventLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ImportErrorsImportErrorId = os.getApiV2ImportErrorsImportErrorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2ImportErrors = os.getApiV2ImportErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Jobs = os.getApiV2Jobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Plugins = os.getApiV2Plugins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2PluginsImportErrors = os.getApiV2PluginsImportErrors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2PoolsPoolName = os.getApiV2PoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV2PoolsPoolName = os.deleteApiV2PoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2PoolsPoolName = os.patchApiV2PoolsPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Pools = os.getApiV2Pools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2Pools = os.postApiV2Pools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2Pools = os.patchApiV2Pools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Providers = os.getApiV2Providers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ProvidersProviderName = os.getApiV2ProvidersProviderName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2AssetsAssetIdStateStore = os.getApiV2AssetsAssetIdStateStore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2AssetsAssetIdStateStore = os.deleteApiV2AssetsAssetIdStateStore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2AssetsAssetIdStateStoreKey = os.getApiV2AssetsAssetIdStateStoreKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV2AssetsAssetIdStateStoreKey = os.putApiV2AssetsAssetIdStateStoreKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2AssetsAssetIdStateStoreKey =
  os.deleteApiV2AssetsAssetIdStateStoreKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore =
  os.deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey =
  os.putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey =
  os.deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey =
  os.deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries =
  os.postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId =
  os.deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstances =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstances =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList =
  os.postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postApiV2DagsDagIdClearTaskInstances = os.postApiV2DagsDagIdClearTaskInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdTasks = os.getApiV2DagsDagIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdTasksTaskId = os.getApiV2DagsDagIdTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2Triggers = os.getApiV2Triggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2TriggersTriggerId = os.getApiV2TriggersTriggerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2VariablesVariableKey = os.getApiV2VariablesVariableKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV2VariablesVariableKey = os.deleteApiV2VariablesVariableKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV2VariablesVariableKey = os.patchApiV2VariablesVariableKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2Variables = os.getApiV2Variables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2Variables = os.postApiV2Variables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV2Variables = os.patchApiV2Variables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putApiV2ParseDagFileFileToken = os.putApiV2ParseDagFileFileToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagTags = os.getApiV2DagTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagVersionsDiff = os.getApiV2DagsDagIdDagVersionsDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagsDagIdDagVersionsVersionNumber =
  os.getApiV2DagsDagIdDagVersionsVersionNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2DagsDagIdDagVersions = os.getApiV2DagsDagIdDagVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails =
  os.patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber =
  os.getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getApiV2DagsDagIdDagRunsDagRunIdHitlDetails =
  os.getApiV2DagsDagIdDagRunsDagRunIdHitlDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2MonitorHealth = os.getApiV2MonitorHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Version = os.getApiV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2AuthLogin = os.getApiV2AuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2AuthCliMetadata = os.getApiV2AuthCliMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2AuthLogout = os.getApiV2AuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
