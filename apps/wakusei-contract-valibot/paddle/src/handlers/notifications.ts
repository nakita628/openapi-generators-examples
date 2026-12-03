import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotifications = os.getNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsNotificationId = os.getNotificationsNotificationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsNotificationIdLogs = os.getNotificationsNotificationIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsNotificationIdReplay =
  os.postNotificationsNotificationIdReplay.handler(async ({ input }) => { throw new Error('Not implemented') })
