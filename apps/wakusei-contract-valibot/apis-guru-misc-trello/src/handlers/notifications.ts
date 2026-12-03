import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postNotificationsAllRead = os.postNotificationsAllRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotification = os.getNotificationsIdNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationsIdNotification = os.putNotificationsIdNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdNotificationBoard = os.getNotificationsIdNotificationBoard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdNotificationBoardField =
  os.getNotificationsIdNotificationBoardField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationCard = os.getNotificationsIdNotificationCard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdNotificationCardField =
  os.getNotificationsIdNotificationCardField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationDisplay =
  os.getNotificationsIdNotificationDisplay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationEntities =
  os.getNotificationsIdNotificationEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationList = os.getNotificationsIdNotificationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdNotificationListField =
  os.getNotificationsIdNotificationListField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationMember = os.getNotificationsIdNotificationMember.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdNotificationMemberField =
  os.getNotificationsIdNotificationMemberField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationMemberCreator =
  os.getNotificationsIdNotificationMemberCreator.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationMemberCreatorField =
  os.getNotificationsIdNotificationMemberCreatorField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationOrganization =
  os.getNotificationsIdNotificationOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsIdNotificationOrganizationField =
  os.getNotificationsIdNotificationOrganizationField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsIdNotificationUnread = os.putNotificationsIdNotificationUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsIdNotificationField = os.getNotificationsIdNotificationField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
