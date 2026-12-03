import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSamplingSettings = os.getSamplingSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSamplingSettingsScope = os.getSamplingSettingsScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSamplingSettingsScope = os.deleteSamplingSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSamplingSettingsScope = os.patchSamplingSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
