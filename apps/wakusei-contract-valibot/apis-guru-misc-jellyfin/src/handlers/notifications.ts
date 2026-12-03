import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNotificationsAdmin = os.postNotificationsAdmin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsServices = os.getNotificationsServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsTypes = os.getNotificationsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsUserId = os.getNotificationsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationsUserIdRead = os.postNotificationsUserIdRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsUserIdSummary = os.getNotificationsUserIdSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsUserIdUnread = os.postNotificationsUserIdUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
