import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAiHelpInferenceEngineParameters = os.getAiHelpInferenceEngineParameters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAiModel = os.getAiModel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiModel = os.postAiModel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiDeploymentIdScale = os.postAiDeploymentIdScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiDeployment = os.getAiDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiDeployment = os.postAiDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiApiKeyId = os.getAiApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiApiKeyId = os.deleteAiApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAiApiKeyId = os.patchAiApiKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiApiKeyIdRotate = os.postAiApiKeyIdRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiDeploymentId = os.getAiDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiDeploymentId = os.deleteAiDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAiDeploymentId = os.patchAiDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiInstanceType = os.getAiInstanceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiModelId = os.getAiModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiModelId = os.deleteAiModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiApiKeyIdReveal = os.getAiApiKeyIdReveal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiApiKey = os.getAiApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiApiKey = os.postAiApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiQuota = os.getAiQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiDeploymentIdApiKey = os.getAiDeploymentIdApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiDeploymentIdLogs = os.getAiDeploymentIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
