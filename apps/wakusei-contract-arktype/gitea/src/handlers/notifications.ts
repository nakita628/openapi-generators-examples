import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotifications = os.getNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotifications = os.putNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsNew = os.getNotificationsNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsThreadsId = os.getNotificationsThreadsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNotificationsThreadsId = os.patchNotificationsThreadsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
