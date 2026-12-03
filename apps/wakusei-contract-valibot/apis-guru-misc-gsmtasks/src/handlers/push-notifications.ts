import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPushNotifications = os.getPushNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPushNotifications = os.postPushNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPushNotificationsId = os.getPushNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPushNotificationsId = os.putPushNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePushNotificationsId = os.deletePushNotificationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPushNotificationsId = os.patchPushNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPushNotificationsIdResend = os.postPushNotificationsIdResend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
