import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPluginsAsynchronousSearch = os.postPluginsAsynchronousSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsAsynchronousSearchId = os.getPluginsAsynchronousSearchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsAsynchronousSearchId = os.deletePluginsAsynchronousSearchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsAsynchronousSearchStats = os.getPluginsAsynchronousSearchStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsFlowFrameworkWorkflow = os.postPluginsFlowFrameworkWorkflow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsFlowFrameworkWorkflowSearch =
  os.getPluginsFlowFrameworkWorkflowSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsFlowFrameworkWorkflowSearch =
  os.postPluginsFlowFrameworkWorkflowSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsFlowFrameworkWorkflowSteps = os.getPluginsFlowFrameworkWorkflowSteps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsFlowFrameworkWorkflowWorkflowId =
  os.getPluginsFlowFrameworkWorkflowWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsFlowFrameworkWorkflowWorkflowId =
  os.putPluginsFlowFrameworkWorkflowWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsFlowFrameworkWorkflowWorkflowId =
  os.deletePluginsFlowFrameworkWorkflowWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsFlowFrameworkWorkflowWorkflowIdDeprovision =
  os.postPluginsFlowFrameworkWorkflowWorkflowIdDeprovision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsFlowFrameworkWorkflowWorkflowIdProvision =
  os.postPluginsFlowFrameworkWorkflowWorkflowIdProvision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsFlowFrameworkWorkflowWorkflowIdStatus =
  os.getPluginsFlowFrameworkWorkflowWorkflowIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsFlowFrameworkWorkflowStateSearch =
  os.getPluginsFlowFrameworkWorkflowStateSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsFlowFrameworkWorkflowStateSearch =
  os.postPluginsFlowFrameworkWorkflowStateSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIsmAdd = os.postPluginsIsmAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIsmAddIndex = os.postPluginsIsmAddIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIsmChangePolicy = os.postPluginsIsmChangePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsIsmChangePolicyIndex = os.postPluginsIsmChangePolicyIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsIsmExplain = os.getPluginsIsmExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIsmExplain = os.postPluginsIsmExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsIsmExplainIndex = os.getPluginsIsmExplainIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsIsmExplainIndex = os.postPluginsIsmExplainIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsIsmPolicies = os.getPluginsIsmPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsIsmPolicies = os.putPluginsIsmPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsIsmPoliciesPolicyId = os.getPluginsIsmPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsIsmPoliciesPolicyId = os.putPluginsIsmPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsIsmPoliciesPolicyId = os.deletePluginsIsmPoliciesPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsIsmRemove = os.postPluginsIsmRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIsmRemoveIndex = os.postPluginsIsmRemoveIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsIsmRetry = os.postPluginsIsmRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIsmRetryIndex = os.postPluginsIsmRetryIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsKnnNodeIdStats = os.getPluginsKnnNodeIdStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsKnnNodeIdStatsStat = os.getPluginsKnnNodeIdStatsStat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsKnnModelsSearch = os.getPluginsKnnModelsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsKnnModelsSearch = os.postPluginsKnnModelsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsKnnModelsTrain = os.postPluginsKnnModelsTrain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsKnnModelsModelId = os.getPluginsKnnModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsKnnModelsModelId = os.deletePluginsKnnModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsKnnModelsModelIdTrain = os.postPluginsKnnModelsModelIdTrain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsKnnStats = os.getPluginsKnnStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsKnnStatsStat = os.getPluginsKnnStatsStat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsKnnWarmupIndex = os.getPluginsKnnWarmupIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsLtrNodeIdStats = os.getPluginsLtrNodeIdStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsLtrNodeIdStatsStat = os.getPluginsLtrNodeIdStatsStat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsLtrStats = os.getPluginsLtrStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsLtrStatsStat = os.getPluginsLtrStatsStat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlExecuteAlgorithmName = os.postPluginsMlExecuteAlgorithmName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlPredictAlgorithmNameModelId =
  os.postPluginsMlPredictAlgorithmNameModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlTrainPredictAlgorithmName =
  os.postPluginsMlTrainPredictAlgorithmName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlTrainAlgorithmName = os.postPluginsMlTrainAlgorithmName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlNodeIdStats = os.getPluginsMlNodeIdStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlNodeIdStatsStat = os.getPluginsMlNodeIdStatsStat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlAgentsRegister = os.postPluginsMlAgentsRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlAgentsSearch = os.getPluginsMlAgentsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlAgentsSearch = os.postPluginsMlAgentsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlAgentsAgentId = os.getPluginsMlAgentsAgentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsMlAgentsAgentId = os.deletePluginsMlAgentsAgentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlAgentsAgentIdExecute = os.postPluginsMlAgentsAgentIdExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlAgentsAgentIdExecuteStream =
  os.postPluginsMlAgentsAgentIdExecuteStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlConnectorsCreate = os.postPluginsMlConnectorsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlConnectorsSearch = os.getPluginsMlConnectorsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlConnectorsSearch = os.postPluginsMlConnectorsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlConnectorsConnectorId = os.getPluginsMlConnectorsConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsMlConnectorsConnectorId = os.putPluginsMlConnectorsConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsMlConnectorsConnectorId = os.deletePluginsMlConnectorsConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlControllersModelId = os.getPluginsMlControllersModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlControllersModelId = os.postPluginsMlControllersModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsMlControllersModelId = os.putPluginsMlControllersModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsMlControllersModelId = os.deletePluginsMlControllersModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemory = os.getPluginsMlMemory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlMemory = os.postPluginsMlMemory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlMemoryContainersCreate = os.postPluginsMlMemoryContainersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryContainersSearch = os.getPluginsMlMemoryContainersSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlMemoryContainersSearch = os.postPluginsMlMemoryContainersSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryContainersMemoryContainerId =
  os.getPluginsMlMemoryContainersMemoryContainerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsMlMemoryContainersMemoryContainerId =
  os.putPluginsMlMemoryContainersMemoryContainerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsMlMemoryContainersMemoryContainerId =
  os.deletePluginsMlMemoryContainersMemoryContainerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlMemoryContainersMemoryContainerIdMemories =
  os.postPluginsMlMemoryContainersMemoryContainerIdMemories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQuery =
  os.postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQuery.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearch =
  os.getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearch.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId =
  os.getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId =
  os.putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId =
  os.deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessions =
  os.postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlMemorySearch = os.getPluginsMlMemorySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlMemorySearch = os.postPluginsMlMemorySearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryMemoryId = os.getPluginsMlMemoryMemoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsMlMemoryMemoryId = os.putPluginsMlMemoryMemoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsMlMemoryMemoryId = os.deletePluginsMlMemoryMemoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryMemoryIdSearch = os.getPluginsMlMemoryMemoryIdSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlMemoryMemoryIdSearch = os.postPluginsMlMemoryMemoryIdSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryMemoryIdMessages = os.getPluginsMlMemoryMemoryIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlMemoryMemoryIdMessages = os.postPluginsMlMemoryMemoryIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryMessageMessageId = os.getPluginsMlMemoryMessageMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsMlMemoryMessageMessageId = os.putPluginsMlMemoryMessageMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlMemoryMessageMessageIdTraces =
  os.getPluginsMlMemoryMessageMessageIdTraces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlModelGroupsRegister = os.postPluginsMlModelGroupsRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlModelGroupsSearch = os.getPluginsMlModelGroupsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelGroupsSearch = os.postPluginsMlModelGroupsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlModelGroupsModelGroupId = os.getPluginsMlModelGroupsModelGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsMlModelGroupsModelGroupId = os.putPluginsMlModelGroupsModelGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsMlModelGroupsModelGroupId =
  os.deletePluginsMlModelGroupsModelGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlModelsRegister = os.postPluginsMlModelsRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsRegisterMeta = os.postPluginsMlModelsRegisterMeta.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlModelsSearch = os.getPluginsMlModelsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlModelsSearch = os.postPluginsMlModelsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsUndeploy = os.postPluginsMlModelsUndeploy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsUnload = os.postPluginsMlModelsUnload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsUpload = os.postPluginsMlModelsUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlModelsModelId = os.getPluginsMlModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsMlModelsModelId = os.putPluginsMlModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsMlModelsModelId = os.deletePluginsMlModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsModelIdDeploy = os.postPluginsMlModelsModelIdDeploy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsModelIdLoad = os.postPluginsMlModelsModelIdLoad.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsModelIdPredict = os.postPluginsMlModelsModelIdPredict.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsModelIdPredictStream =
  os.postPluginsMlModelsModelIdPredictStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlModelsModelIdUndeploy = os.postPluginsMlModelsModelIdUndeploy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsModelIdUnload = os.postPluginsMlModelsModelIdUnload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsMlModelsModelIdChunkChunkNumber =
  os.postPluginsMlModelsModelIdChunkChunkNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlModelsModelIdUploadChunkChunkNumber =
  os.postPluginsMlModelsModelIdUploadChunkChunkNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlModelsMeta = os.postPluginsMlModelsMeta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlProfile = os.getPluginsMlProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlProfileModels = os.getPluginsMlProfileModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlProfileModelsModelId = os.getPluginsMlProfileModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlProfileTasks = os.getPluginsMlProfileTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlProfileTasksTaskId = os.getPluginsMlProfileTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlStats = os.getPluginsMlStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlStatsStat = os.getPluginsMlStatsStat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlTasksSearch = os.getPluginsMlTasksSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlTasksSearch = os.postPluginsMlTasksSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMlTasksTaskId = os.getPluginsMlTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsMlTasksTaskId = os.deletePluginsMlTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlTools = os.getPluginsMlTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsMlToolsExecuteToolName = os.postPluginsMlToolsExecuteToolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsMlToolsToolName = os.getPluginsMlToolsToolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsNeuralNodeIdStats = os.getPluginsNeuralNodeIdStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsNeuralNodeIdStatsStat = os.getPluginsNeuralNodeIdStatsStat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsNeuralStats = os.getPluginsNeuralStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsNeuralStatsStat = os.getPluginsNeuralStatsStat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsNotificationsChannels = os.getPluginsNotificationsChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsNotificationsConfigs = os.getPluginsNotificationsConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsNotificationsConfigs = os.postPluginsNotificationsConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsNotificationsConfigs = os.deletePluginsNotificationsConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsNotificationsConfigsConfigId =
  os.getPluginsNotificationsConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsNotificationsConfigsConfigId =
  os.putPluginsNotificationsConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsNotificationsConfigsConfigId =
  os.deletePluginsNotificationsConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsNotificationsFeatureTestConfigId =
  os.getPluginsNotificationsFeatureTestConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsNotificationsFeatureTestConfigId =
  os.postPluginsNotificationsFeatureTestConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsNotificationsFeatures = os.getPluginsNotificationsFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsObservabilityLocalStats = os.getPluginsObservabilityLocalStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsObservabilityObject = os.getPluginsObservabilityObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsObservabilityObject = os.postPluginsObservabilityObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsObservabilityObject = os.deletePluginsObservabilityObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsObservabilityObjectObjectId =
  os.getPluginsObservabilityObjectObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsObservabilityObjectObjectId =
  os.putPluginsObservabilityObjectObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsObservabilityObjectObjectId =
  os.deletePluginsObservabilityObjectObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsPpl = os.postPluginsPpl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsPplExplain = os.postPluginsPplExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsPplStats = os.getPluginsPplStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsPplStats = os.postPluginsPplStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsQueryDatasources = os.getPluginsQueryDatasources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsQueryDatasources = os.postPluginsQueryDatasources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsQueryDatasources = os.putPluginsQueryDatasources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsQueryDatasourcesDatasourceName =
  os.getPluginsQueryDatasourcesDatasourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsQueryDatasourcesDatasourceName =
  os.deletePluginsQueryDatasourcesDatasourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsQuerySettings = os.putPluginsQuerySettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsRefreshSearchAnalyzersIndex =
  os.postPluginsRefreshSearchAnalyzersIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsReplicationAutofollow = os.postPluginsReplicationAutofollow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsReplicationAutofollow = os.deletePluginsReplicationAutofollow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsReplicationIndexPause = os.postPluginsReplicationIndexPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsReplicationIndexResume = os.postPluginsReplicationIndexResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsReplicationIndexStart = os.putPluginsReplicationIndexStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsReplicationIndexStatus = os.getPluginsReplicationIndexStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsReplicationIndexStop = os.postPluginsReplicationIndexStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsReplicationIndexUpdate = os.putPluginsReplicationIndexUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsReplicationAutofollowStats = os.getPluginsReplicationAutofollowStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsReplicationFollowerStats = os.getPluginsReplicationFollowerStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsReplicationLeaderStats = os.getPluginsReplicationLeaderStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsRollupJobsId = os.getPluginsRollupJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsRollupJobsId = os.putPluginsRollupJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsRollupJobsId = os.deletePluginsRollupJobsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsRollupJobsIdExplain = os.getPluginsRollupJobsIdExplain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsRollupJobsIdStart = os.postPluginsRollupJobsIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsRollupJobsIdStop = os.postPluginsRollupJobsIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSearchRelevanceNodeIdStats = os.getPluginsSearchRelevanceNodeIdStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSearchRelevanceNodeIdStatsStat =
  os.getPluginsSearchRelevanceNodeIdStatsStat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceExperiments = os.getPluginsSearchRelevanceExperiments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSearchRelevanceExperiments = os.putPluginsSearchRelevanceExperiments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSearchRelevanceExperimentsExperimentId =
  os.getPluginsSearchRelevanceExperimentsExperimentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSearchRelevanceExperimentsExperimentId =
  os.deletePluginsSearchRelevanceExperimentsExperimentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceExperimentsSchedule =
  os.getPluginsSearchRelevanceExperimentsSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSearchRelevanceExperimentsSchedule =
  os.postPluginsSearchRelevanceExperimentsSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceExperimentsScheduleExperimentId =
  os.getPluginsSearchRelevanceExperimentsScheduleExperimentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSearchRelevanceExperimentsScheduleExperimentId =
  os.deletePluginsSearchRelevanceExperimentsScheduleExperimentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceJudgments = os.getPluginsSearchRelevanceJudgments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSearchRelevanceJudgments = os.putPluginsSearchRelevanceJudgments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSearchRelevanceJudgmentsJudgmentId =
  os.getPluginsSearchRelevanceJudgmentsJudgmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSearchRelevanceJudgmentsJudgmentId =
  os.deletePluginsSearchRelevanceJudgmentsJudgmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceQuerySets = os.getPluginsSearchRelevanceQuerySets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSearchRelevanceQuerySets = os.postPluginsSearchRelevanceQuerySets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSearchRelevanceQuerySets = os.putPluginsSearchRelevanceQuerySets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSearchRelevanceQuerySetsQuerySetId =
  os.getPluginsSearchRelevanceQuerySetsQuerySetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSearchRelevanceQuerySetsQuerySetId =
  os.deletePluginsSearchRelevanceQuerySetsQuerySetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceSearchConfigurations =
  os.getPluginsSearchRelevanceSearchConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSearchRelevanceSearchConfigurations =
  os.putPluginsSearchRelevanceSearchConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationId =
  os.getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationId =
  os.deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPluginsSearchRelevanceStats = os.getPluginsSearchRelevanceStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSearchRelevanceStatsStat = os.getPluginsSearchRelevanceStatsStat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityAnalyticsAlerts = os.getPluginsSecurityAnalyticsAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityAnalyticsFindingsSearch =
  os.getPluginsSecurityAnalyticsFindingsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityAnalyticsFindingsCorrelate =
  os.getPluginsSecurityAnalyticsFindingsCorrelate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiUpgradeCheck = os.getPluginsSecurityApiUpgradeCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityApiUpgradePerform = os.postPluginsSecurityApiUpgradePerform.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiAccount = os.getPluginsSecurityApiAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiAccount = os.putPluginsSecurityApiAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiActiongroups = os.getPluginsSecurityApiActiongroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiActiongroups = os.patchPluginsSecurityApiActiongroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiActiongroupsActionGroup =
  os.getPluginsSecurityApiActiongroupsActionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSecurityApiActiongroupsActionGroup =
  os.putPluginsSecurityApiActiongroupsActionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSecurityApiActiongroupsActionGroup =
  os.deletePluginsSecurityApiActiongroupsActionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPluginsSecurityApiActiongroupsActionGroup =
  os.patchPluginsSecurityApiActiongroupsActionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiAllowlist = os.getPluginsSecurityApiAllowlist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiAllowlist = os.putPluginsSecurityApiAllowlist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiAllowlist = os.patchPluginsSecurityApiAllowlist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiAudit = os.getPluginsSecurityApiAudit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiAudit = os.patchPluginsSecurityApiAudit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiAuditConfig = os.putPluginsSecurityApiAuditConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityApiAuthtoken = os.postPluginsSecurityApiAuthtoken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiCache = os.getPluginsSecurityApiCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityApiCache = os.postPluginsSecurityApiCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiCache = os.putPluginsSecurityApiCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsSecurityApiCache = os.deletePluginsSecurityApiCache.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiCertificates = os.getPluginsSecurityApiCertificates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiCertificatesNodeId =
  os.getPluginsSecurityApiCertificatesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSecurityApiGenerateonbehalfoftoken =
  os.postPluginsSecurityApiGenerateonbehalfoftoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiInternalusers = os.getPluginsSecurityApiInternalusers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiInternalusers = os.patchPluginsSecurityApiInternalusers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiInternalusersUsername =
  os.getPluginsSecurityApiInternalusersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSecurityApiInternalusersUsername =
  os.putPluginsSecurityApiInternalusersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSecurityApiInternalusersUsername =
  os.deletePluginsSecurityApiInternalusersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPluginsSecurityApiInternalusersUsername =
  os.patchPluginsSecurityApiInternalusersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSecurityApiInternalusersUsernameAuthtoken =
  os.postPluginsSecurityApiInternalusersUsernameAuthtoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSecurityApiMigrate = os.postPluginsSecurityApiMigrate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiNodesdn = os.getPluginsSecurityApiNodesdn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiNodesdn = os.patchPluginsSecurityApiNodesdn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiNodesdnClusterName =
  os.getPluginsSecurityApiNodesdnClusterName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSecurityApiNodesdnClusterName =
  os.putPluginsSecurityApiNodesdnClusterName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSecurityApiNodesdnClusterName =
  os.deletePluginsSecurityApiNodesdnClusterName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPluginsSecurityApiNodesdnClusterName =
  os.patchPluginsSecurityApiNodesdnClusterName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiPermissionsinfo = os.getPluginsSecurityApiPermissionsinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiRoles = os.getPluginsSecurityApiRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiRoles = os.patchPluginsSecurityApiRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiRolesRole = os.getPluginsSecurityApiRolesRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiRolesRole = os.putPluginsSecurityApiRolesRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsSecurityApiRolesRole = os.deletePluginsSecurityApiRolesRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiRolesRole = os.patchPluginsSecurityApiRolesRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiRolesmapping = os.getPluginsSecurityApiRolesmapping.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiRolesmapping = os.patchPluginsSecurityApiRolesmapping.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiRolesmappingRole =
  os.getPluginsSecurityApiRolesmappingRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSecurityApiRolesmappingRole =
  os.putPluginsSecurityApiRolesmappingRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsSecurityApiRolesmappingRole =
  os.deletePluginsSecurityApiRolesmappingRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPluginsSecurityApiRolesmappingRole =
  os.patchPluginsSecurityApiRolesmappingRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiSecurityconfig = os.getPluginsSecurityApiSecurityconfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiSecurityconfig =
  os.patchPluginsSecurityApiSecurityconfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSecurityApiSecurityconfigConfig =
  os.putPluginsSecurityApiSecurityconfigConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiSslCerts = os.getPluginsSecurityApiSslCerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiSslHttpReloadcerts =
  os.putPluginsSecurityApiSslHttpReloadcerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsSecurityApiSslTransportReloadcerts =
  os.putPluginsSecurityApiSslTransportReloadcerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiTenancyConfig = os.getPluginsSecurityApiTenancyConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiTenancyConfig = os.putPluginsSecurityApiTenancyConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiTenants = os.getPluginsSecurityApiTenants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPluginsSecurityApiTenants = os.patchPluginsSecurityApiTenants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiTenantsTenant = os.getPluginsSecurityApiTenantsTenant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiTenantsTenant = os.putPluginsSecurityApiTenantsTenant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsSecurityApiTenantsTenant =
  os.deletePluginsSecurityApiTenantsTenant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPluginsSecurityApiTenantsTenant = os.patchPluginsSecurityApiTenantsTenant.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiUser = os.getPluginsSecurityApiUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityApiUserUsername = os.getPluginsSecurityApiUserUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSecurityApiUserUsername = os.putPluginsSecurityApiUserUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsSecurityApiUserUsername = os.deletePluginsSecurityApiUserUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityApiUserUsernameAuthtoken =
  os.postPluginsSecurityApiUserUsernameAuthtoken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSecurityApiValidate = os.getPluginsSecurityApiValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityAuthinfo = os.getPluginsSecurityAuthinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityAuthinfo = os.postPluginsSecurityAuthinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityDashboardsinfo = os.getPluginsSecurityDashboardsinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityDashboardsinfo = os.postPluginsSecurityDashboardsinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityHealth = os.getPluginsSecurityHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSecurityHealth = os.postPluginsSecurityHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityTenantinfo = os.getPluginsSecurityTenantinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSecurityTenantinfo = os.postPluginsSecurityTenantinfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityWhoami = os.getPluginsSecurityWhoami.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSecurityWhoami = os.postPluginsSecurityWhoami.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSecurityWhoamiprotected = os.getPluginsSecurityWhoamiprotected.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSmPolicies = os.getPluginsSmPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSmPoliciesPolicyName = os.getPluginsSmPoliciesPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSmPoliciesPolicyName = os.postPluginsSmPoliciesPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsSmPoliciesPolicyName = os.putPluginsSmPoliciesPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePluginsSmPoliciesPolicyName = os.deletePluginsSmPoliciesPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsSmPoliciesPolicyNameExplain =
  os.getPluginsSmPoliciesPolicyNameExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSmPoliciesPolicyNameStart = os.postPluginsSmPoliciesPolicyNameStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSmPoliciesPolicyNameStop = os.postPluginsSmPoliciesPolicyNameStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsSql = os.postPluginsSql.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSqlExplain = os.postPluginsSqlExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSqlClose = os.postPluginsSqlClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsSqlStats = os.getPluginsSqlStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsSqlStats = os.postPluginsSqlStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsTransform = os.getPluginsTransform.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsTransformPreview = os.postPluginsTransformPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsTransformId = os.getPluginsTransformId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsTransformId = os.putPluginsTransformId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsTransformId = os.deletePluginsTransformId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsTransformIdExplain = os.getPluginsTransformIdExplain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsTransformIdStart = os.postPluginsTransformIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsTransformIdStop = os.postPluginsTransformIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsGeospatialUploadStats = os.getPluginsGeospatialUploadStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPluginsGeospatialGeojsonUpload = os.postPluginsGeospatialGeojsonUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsGeospatialGeojsonUpload = os.putPluginsGeospatialGeojsonUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsGeospatialIp2geoDatasource = os.getPluginsGeospatialIp2geoDatasource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsGeospatialIp2geoDatasourceName =
  os.getPluginsGeospatialIp2geoDatasourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsGeospatialIp2geoDatasourceName =
  os.putPluginsGeospatialIp2geoDatasourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePluginsGeospatialIp2geoDatasourceName =
  os.deletePluginsGeospatialIp2geoDatasourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsGeospatialIp2geoDatasourceNameSettings =
  os.putPluginsGeospatialIp2geoDatasourceNameSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsUbiInitialize = os.postPluginsUbiInitialize.handler(async ({ input }) => { throw new Error('Not implemented') })
