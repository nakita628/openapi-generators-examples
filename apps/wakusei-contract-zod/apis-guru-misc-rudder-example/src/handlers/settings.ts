import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettings = os.getSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsAllowedNetworksNodeId = os.getSettingsAllowedNetworksNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsAllowedNetworksNodeId = os.postSettingsAllowedNetworksNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsAllowedNetworksNodeIdDiff =
  os.postSettingsAllowedNetworksNodeIdDiff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsSettingId = os.getSettingsSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsSettingId = os.postSettingsSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
