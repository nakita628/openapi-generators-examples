import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Chat = os.postV1Chat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Generate = os.postV1Generate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Embed = os.postV1Embed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmbedJobs = os.getV1EmbedJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EmbedJobs = os.postV1EmbedJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EmbedJobsId = os.getV1EmbedJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EmbedJobsIdCancel = os.postV1EmbedJobsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Rerank = os.postV1Rerank.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Classify = os.postV1Classify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Datasets = os.getV1Datasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Datasets = os.postV1Datasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsUsage = os.getV1DatasetsUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatasetsId = os.getV1DatasetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DatasetsId = os.deleteV1DatasetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Summarize = os.postV1Summarize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Tokenize = os.postV1Tokenize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Detokenize = os.postV1Detokenize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Connectors = os.getV1Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Connectors = os.postV1Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectorsId = os.getV1ConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectorsId = os.deleteV1ConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ConnectorsId = os.patchV1ConnectorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorsIdOauthAuthorize = os.postV1ConnectorsIdOauthAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ModelsModel = os.getV1ModelsModel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Models = os.getV1Models.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CheckApiKey = os.postV1CheckApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FinetuningFinetunedModels = os.getV1FinetuningFinetunedModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FinetuningFinetunedModels = os.postV1FinetuningFinetunedModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FinetuningFinetunedModelsId = os.getV1FinetuningFinetunedModelsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1FinetuningFinetunedModelsId = os.deleteV1FinetuningFinetunedModelsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1FinetuningFinetunedModelsId = os.patchV1FinetuningFinetunedModelsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FinetuningFinetunedModelsFinetunedModelIdEvents =
  os.getV1FinetuningFinetunedModelsFinetunedModelIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics =
  os.getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
