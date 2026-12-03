import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssetModels = os.getAssetModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetModels = os.postAssetModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetModelsAssetModelId = os.getAssetModelsAssetModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAssetModelsAssetModelId = os.putAssetModelsAssetModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAssetModelsAssetModelId = os.deleteAssetModelsAssetModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssetModelsAssetModelIdProperties = os.getAssetModelsAssetModelIdProperties.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
