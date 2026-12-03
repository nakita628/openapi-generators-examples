import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataRetentionSettings = os.getDataRetentionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataRetentionSettingsLevelId = os.getDataRetentionSettingsLevelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDataRetentionSettingsLevelId = os.deleteDataRetentionSettingsLevelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDataRetentionSettingsLevelId = os.patchDataRetentionSettingsLevelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
