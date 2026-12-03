import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserSettings = os.getUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserSettings = os.postUserSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserSettingsViewUserSettingId = os.getUserSettingsViewUserSettingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserSettingsSetSettingUserIdUserSettingName =
  os.postUserSettingsSetSettingUserIdUserSettingName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserSettingsGetSettingUserIdUserSettingName =
  os.getUserSettingsGetSettingUserIdUserSettingName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserSettingsDeleteUserSettingId =
  os.deleteUserSettingsDeleteUserSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
