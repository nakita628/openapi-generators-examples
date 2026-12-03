import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationSettings = os.getNotificationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationSettings = os.postNotificationSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationSettingsId = os.getNotificationSettingsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationSettingsId = os.deleteNotificationSettingsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
