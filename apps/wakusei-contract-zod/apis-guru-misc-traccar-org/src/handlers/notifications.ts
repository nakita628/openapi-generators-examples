import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotifications = os.getNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotifications = os.postNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationsTest = os.postNotificationsTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsTypes = os.getNotificationsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsId = os.putNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotificationsId = os.deleteNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
