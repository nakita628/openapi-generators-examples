import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getModels = os.getModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModels = os.postModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsModelId = os.getModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModelsModelId = os.deleteModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchModelsModelId = os.patchModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsModelIdDataBundles = os.getModelsModelIdDataBundles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModelsModelIdDataBundles = os.postModelsModelIdDataBundles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteModelsModelIdDataBundlesDataBundleId =
  os.deleteModelsModelIdDataBundlesDataBundleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchModelsModelIdDataBundlesDataBundleId =
  os.patchModelsModelIdDataBundlesDataBundleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModelsModelIdTrainings = os.getModelsModelIdTrainings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModelsModelIdTrainings = os.postModelsModelIdTrainings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchModelsModelIdTrainingsTrainingId =
  os.patchModelsModelIdTrainingsTrainingId.handler(async ({ input }) => { throw new Error('Not implemented') })
