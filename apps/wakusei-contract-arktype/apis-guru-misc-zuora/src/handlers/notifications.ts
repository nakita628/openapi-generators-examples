import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotificationsEmailTemplates = os.getNotificationsEmailTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNotificationsEmailTemplates = os.postNotificationsEmailTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsEmailTemplatesId = os.getNotificationsEmailTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNotificationsEmailTemplatesId = os.putNotificationsEmailTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationsEmailTemplatesId = os.deleteNotificationsEmailTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNotificationsHistory = os.deleteNotificationsHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsHistoryTasksId = os.getNotificationsHistoryTasksId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNotificationsNotificationDefinitions =
  os.getNotificationsNotificationDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotificationsNotificationDefinitions =
  os.postNotificationsNotificationDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotificationsNotificationDefinitionsId =
  os.getNotificationsNotificationDefinitionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNotificationsNotificationDefinitionsId =
  os.putNotificationsNotificationDefinitionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotificationsNotificationDefinitionsId =
  os.deleteNotificationsNotificationDefinitionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
