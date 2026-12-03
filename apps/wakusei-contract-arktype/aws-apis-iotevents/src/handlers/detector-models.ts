import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDetectorModels = os.getDetectorModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDetectorModels = os.postDetectorModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDetectorModelsDetectorModelName = os.getDetectorModelsDetectorModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDetectorModelsDetectorModelName = os.postDetectorModelsDetectorModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDetectorModelsDetectorModelName =
  os.deleteDetectorModelsDetectorModelName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDetectorModelsDetectorModelNameVersions =
  os.getDetectorModelsDetectorModelNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
