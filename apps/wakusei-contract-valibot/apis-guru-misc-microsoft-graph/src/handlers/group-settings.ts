import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupSettings = os.getGroupSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupSettings = os.postGroupSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupSettingsCount = os.getGroupSettingsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupSettingsGroupSettingId = os.getGroupSettingsGroupSettingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteGroupSettingsGroupSettingId = os.deleteGroupSettingsGroupSettingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupSettingsGroupSettingId = os.patchGroupSettingsGroupSettingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
