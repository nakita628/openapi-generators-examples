import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotifications = os.getNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsUnread = os.getNotificationsUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
