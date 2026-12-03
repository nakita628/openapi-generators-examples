import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getThresholdSettings = os.getThresholdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getThresholdSettingsScope = os.getThresholdSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteThresholdSettingsScope = os.deleteThresholdSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchThresholdSettingsScope = os.patchThresholdSettingsScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
