import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationSettings = os.getNotificationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationSettings = os.postNotificationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationSettingsNotificationSettingId =
  os.getNotificationSettingsNotificationSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotificationSettingsNotificationSettingId =
  os.deleteNotificationSettingsNotificationSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNotificationSettingsNotificationSettingId =
  os.patchNotificationSettingsNotificationSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
