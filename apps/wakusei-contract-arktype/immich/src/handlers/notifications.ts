import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotifications = os.getNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotifications = os.putNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotifications = os.deleteNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsId = os.getNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsId = os.putNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotificationsId = os.deleteNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
