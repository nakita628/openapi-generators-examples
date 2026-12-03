import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiAssets = os.getApiAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAssets = os.postApiAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAssetsId = os.getApiAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiAssetsId = os.putApiAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiAssetsId = os.deleteApiAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAssetsIdContent = os.getApiAssetsIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAssetsIdTags = os.postApiAssetsIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiAssetsIdTags = os.deleteApiAssetsIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAssetsFromHash = os.postApiAssetsFromHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAssetsPrune = os.postApiAssetsPrune.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAssetsSeed = os.postApiAssetsSeed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAssetsSeedCancel = os.postApiAssetsSeedCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAssetsSeedStatus = os.getApiAssetsSeedStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAssetsTagsRefine = os.getApiAssetsTagsRefine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBillingChurnkeyAuth = os.getApiBillingChurnkeyAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiDefaultWorkflow = os.getApiDefaultWorkflow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDeployBundle = os.postApiDeployBundle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDeploySummary = os.getApiDeploySummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiEmbeddings = os.getApiEmbeddings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiExperimentModels = os.getApiExperimentModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiExperimentModelsFolder = os.getApiExperimentModelsFolder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiExtensions = os.getApiExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFeatures = os.getApiFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFeedback = os.postApiFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFilesMaskLayers = os.getApiFilesMaskLayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFree = os.postApiFree.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiGlobalSubgraphs = os.getApiGlobalSubgraphs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiGlobalSubgraphsId = os.getApiGlobalSubgraphsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiHistory = os.postApiHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHistoryV2 = os.getApiHistoryV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHistoryV2PromptId = os.getApiHistoryV2PromptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiI18n = os.getApiI18n.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiInterrupt = os.postApiInterrupt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiJobJobIdStatus = os.getApiJobJobIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiJobs = os.getApiJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiJobsJobId = os.getApiJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiJobsJobIdAssets = os.getApiJobsJobIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiJobsJobIdCancel = os.postApiJobsJobIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiJobsCancel = os.postApiJobsCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNodeReplacements = os.getApiNodeReplacements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiObjectInfo = os.getApiObjectInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPrompt = os.getApiPrompt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPrompt = os.postApiPrompt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiQueue = os.getApiQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiQueue = os.postApiQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSettings = os.getApiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSettings = os.postApiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSettingsId = os.getApiSettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSettingsId = os.postApiSettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSystemStats = os.getApiSystemStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTags = os.getApiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTasks = os.getApiTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTasksTaskId = os.getApiTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadImage = os.postApiUploadImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUploadMask = os.postApiUploadMask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUser = os.getApiUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserdata = os.getApiUserdata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserdataFile = os.getApiUserdataFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserdataFile = os.postApiUserdataFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUserdataFile = os.deleteApiUserdataFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserdataFileMoveDest = os.postApiUserdataFileMoveDest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserdataFilePublish = os.getApiUserdataFilePublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUserdataFilePublish = os.postApiUserdataFilePublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUsers = os.getApiUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVhsQueryvideo = os.getApiVhsQueryvideo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiView = os.getApiView.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWorkflowTemplates = os.getApiWorkflowTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWorkflows = os.getApiWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiWorkflows = os.postApiWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWorkflowsWorkflowId = os.getApiWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiWorkflowsWorkflowId = os.deleteApiWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiWorkflowsWorkflowId = os.patchApiWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWorkflowsWorkflowIdContent = os.getApiWorkflowsWorkflowIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiWorkflowsWorkflowIdFork = os.postApiWorkflowsWorkflowIdFork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiWorkflowsWorkflowIdVersions = os.postApiWorkflowsWorkflowIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWorkflowsPublishedShareId = os.getApiWorkflowsPublishedShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
