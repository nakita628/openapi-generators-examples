import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPredictorSettings = os.getPredictorSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPredictorSettingsScope = os.getPredictorSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePredictorSettingsScope = os.deletePredictorSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPredictorSettingsScope = os.patchPredictorSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
