import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalysisDetectorModelsAnalysisId = os.getAnalysisDetectorModelsAnalysisId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalysisDetectorModelsAnalysisIdResults =
  os.getAnalysisDetectorModelsAnalysisIdResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnalysisDetectorModels = os.postAnalysisDetectorModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
