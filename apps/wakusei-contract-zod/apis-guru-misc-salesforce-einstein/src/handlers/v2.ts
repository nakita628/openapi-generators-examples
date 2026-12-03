import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Apiusage = os.getV2Apiusage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LanguageDatasets = os.getV2LanguageDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LanguageDatasetsUpload = os.postV2LanguageDatasetsUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LanguageDatasetsUploadSync = os.postV2LanguageDatasetsUploadSync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LanguageDatasetsDatasetId = os.getV2LanguageDatasetsDatasetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2LanguageDatasetsDatasetId = os.deleteV2LanguageDatasetsDatasetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LanguageDatasetsDatasetIdExamples =
  os.getV2LanguageDatasetsDatasetIdExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LanguageDatasetsDatasetIdModels = os.getV2LanguageDatasetsDatasetIdModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2LanguageDatasetsDatasetIdUpload = os.putV2LanguageDatasetsDatasetIdUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LanguageDeletionId = os.getV2LanguageDeletionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LanguageExamples = os.getV2LanguageExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LanguageFeedback = os.postV2LanguageFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LanguageIntent = os.postV2LanguageIntent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LanguageModelsModelId = os.getV2LanguageModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2LanguageModelsModelId = os.deleteV2LanguageModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LanguageModelsModelIdLc = os.getV2LanguageModelsModelIdLc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LanguageRetrain = os.postV2LanguageRetrain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LanguageSentiment = os.postV2LanguageSentiment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LanguageTrain = os.postV2LanguageTrain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LanguageTrainModelId = os.getV2LanguageTrainModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Oauth2Token = os.postV2Oauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Oauth2TokensToken = os.deleteV2Oauth2TokensToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2VisionBulkfeedback = os.putV2VisionBulkfeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2VisionDatasets = os.getV2VisionDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionDatasets = os.postV2VisionDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionDatasetsUpload = os.postV2VisionDatasetsUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2VisionDatasetsUploadSync = os.postV2VisionDatasetsUploadSync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VisionDatasetsDatasetId = os.getV2VisionDatasetsDatasetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2VisionDatasetsDatasetId = os.deleteV2VisionDatasetsDatasetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VisionDatasetsDatasetIdExamples = os.getV2VisionDatasetsDatasetIdExamples.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2VisionDatasetsDatasetIdExamples =
  os.postV2VisionDatasetsDatasetIdExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2VisionDatasetsDatasetIdModels = os.getV2VisionDatasetsDatasetIdModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2VisionDatasetsDatasetIdUpload = os.putV2VisionDatasetsDatasetIdUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VisionDeletionId = os.getV2VisionDeletionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionDetect = os.postV2VisionDetect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2VisionExamples = os.getV2VisionExamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionFeedback = os.postV2VisionFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2VisionModelsModelId = os.getV2VisionModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2VisionModelsModelId = os.deleteV2VisionModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2VisionModelsModelIdLc = os.getV2VisionModelsModelIdLc.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2VisionOcr = os.postV2VisionOcr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionPredict = os.postV2VisionPredict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionRetrain = os.postV2VisionRetrain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2VisionTrain = os.postV2VisionTrain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2VisionTrainModelId = os.getV2VisionTrainModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
