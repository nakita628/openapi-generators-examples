import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationsId = os.getNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsId = os.putNotificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdField = os.getNotificationsIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationsAllRead = os.postNotificationsAllRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsIdUnread = os.putNotificationsIdUnread.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdBoard = os.getNotificationsIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdCard = os.getNotificationsIdCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdList = os.getNotificationsIdList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdMember = os.getNotificationsIdMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdMemberCreator = os.getNotificationsIdMemberCreator.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdOrganization = os.getNotificationsIdOrganization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
